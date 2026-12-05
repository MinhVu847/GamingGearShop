/**
 * TÌM KIẾM SẢN PHẨM TRÊN HEADER - PHONG CÁCH XANH
 * File: js/search.js
 * Tính năng:
 * - Gợi ý sản phẩm trực tiếp theo tên khi gõ (hỗ trợ tiếng Việt không dấu)
 * - Điều hướng bàn phím (Lên/Xuống/Enter/Esc) và nút xóa nhanh
 * - Nhấn Enter / icon kính lúp để xem tất cả kết quả ở trang danh mục
 */
(function () {
  'use strict';

  const MAX_SUGGESTIONS = 6;
  const DEBOUNCE_MS = 150;

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(price) {
    if (typeof price !== 'number' || Number.isNaN(price)) return '';
    return price.toLocaleString('vi-VN') + '₫';
  }

  function highlightMatch(name, query) {
    const safeName = escapeHtml(name);
    const trimmed = query.trim();
    if (!trimmed) return safeName;

    const normName = normalizeText(name);
    const normQuery = normalizeText(trimmed);
    const idx = normName.indexOf(normQuery);
    if (idx === -1) return safeName;

    // Map normalized index back to original string slice of same length
    const before = escapeHtml(name.slice(0, idx));
    const match = escapeHtml(name.slice(idx, idx + trimmed.length));
    const after = escapeHtml(name.slice(idx + trimmed.length));
    return `${before}<mark class="search-highlight">${match}</mark>${after}`;
  }

  function searchProductsByName(query) {
    const products = Array.isArray(window.ALL_PRODUCTS) ? window.ALL_PRODUCTS : [];
    const normQuery = normalizeText(query);
    if (!normQuery) return [];

    return products.filter((p) => normalizeText(p.name).includes(normQuery));
  }

  function initHeaderSearch() {
    const searchBox = document.querySelector('.search-box');
    if (!searchBox) return;

    const input = searchBox.querySelector('input');
    const searchIcon = searchBox.querySelector('i');
    if (!input) return;

    // Tạo nút xóa nhanh
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'search-clear-btn';
    clearBtn.setAttribute('aria-label', 'Xóa tìm kiếm');
    clearBtn.innerHTML = '&times;';
    clearBtn.hidden = !input.value.trim();
    searchBox.appendChild(clearBtn);

    // Tạo dropdown kết quả
    const dropdown = document.createElement('div');
    dropdown.className = 'search-dropdown';
    dropdown.setAttribute('role', 'listbox');
    dropdown.hidden = true;
    searchBox.appendChild(dropdown);

    let debounceTimer = null;
    let activeIndex = -1;
    let currentResults = [];

    function updateClearButton() {
      clearBtn.hidden = input.value.length === 0;
    }

    function closeDropdown() {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      activeIndex = -1;
      currentResults = [];
    }

    function updateActiveItem(items) {
      items.forEach((el, idx) => {
        el.classList.toggle('is-active', idx === activeIndex);
      });
      if (activeIndex >= 0 && items[activeIndex]) {
        items[activeIndex].scrollIntoView({ block: 'nearest' });
      }
    }

    function submitSearch() {
      const query = input.value.trim();
      if (!query) {
        input.focus();
        return;
      }

      const items = dropdown.querySelectorAll('.search-result-item');
      if (activeIndex >= 0 && items[activeIndex]) {
        items[activeIndex].click();
        return;
      }

      const matches = searchProductsByName(query);
      if (matches.length === 1) {
        window.location.href = `product-detail.html?id=${encodeURIComponent(matches[0].id)}`;
        return;
      }

      // Nếu đang ở trang danh mục thì chỉ cần đóng dropdown (trang tự lọc)
      if (window.location.pathname.toLowerCase().includes('mousecategory.html')) {
        closeDropdown();
        return;
      }

      window.location.href = `mousecategory.html?q=${encodeURIComponent(query)}`;
    }

    function renderDropdown(query) {
      const trimmed = query.trim();
      if (!trimmed) {
        closeDropdown();
        return;
      }

      currentResults = searchProductsByName(trimmed);
      activeIndex = -1;

      if (currentResults.length === 0) {
        dropdown.innerHTML = `
          <div class="search-empty">
            Không tìm thấy sản phẩm nào khớp với "<strong>${escapeHtml(trimmed)}</strong>"
          </div>
        `;
        dropdown.hidden = false;
        return;
      }

      const visible = currentResults.slice(0, MAX_SUGGESTIONS);
      const itemsHtml = visible
        .map((p) => {
          const oldPriceHtml = p.oldPrice
            ? `<span class="search-item-old-price">${formatPrice(p.oldPrice)}</span>`
            : '';
          return `
            <a class="search-result-item" role="option" href="product-detail.html?id=${encodeURIComponent(p.id)}">
              <img class="search-item-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy">
              <div class="search-item-info">
                <div class="search-item-name">${highlightMatch(p.name, trimmed)}</div>
                <div class="search-item-price">
                  <span>${formatPrice(p.price)}</span>
                  ${oldPriceHtml}
                </div>
              </div>
            </a>
          `;
        })
        .join('');

      const footerHtml =
        currentResults.length > MAX_SUGGESTIONS
          ? `<a class="search-view-all" href="mousecategory.html?q=${encodeURIComponent(trimmed)}">
               Xem tất cả ${currentResults.length} kết quả &rsaquo;
             </a>`
          : '';

      dropdown.innerHTML = itemsHtml + footerHtml;
      dropdown.hidden = false;
    }

    input.addEventListener('input', () => {
      updateClearButton();
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        renderDropdown(input.value);
      }, DEBOUNCE_MS);
    });

    input.addEventListener('focus', () => {
      if (input.value.trim()) {
        renderDropdown(input.value);
      }
    });

    input.addEventListener('keydown', (e) => {
      const items = dropdown.querySelectorAll('.search-result-item');

      if (e.key === 'ArrowDown') {
        if (dropdown.hidden || items.length === 0) return;
        e.preventDefault();
        activeIndex = (activeIndex + 1) % items.length;
        updateActiveItem(items);
      } else if (e.key === 'ArrowUp') {
        if (dropdown.hidden || items.length === 0) return;
        e.preventDefault();
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        updateActiveItem(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        submitSearch();
      } else if (e.key === 'Escape') {
        closeDropdown();
        input.blur();
      }
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      updateClearButton();
      closeDropdown();
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    });

    if (searchIcon) {
      searchIcon.style.cursor = 'pointer';
      searchIcon.addEventListener('click', submitSearch);
    }

    document.addEventListener('click', (e) => {
      if (!searchBox.contains(e.target)) {
        closeDropdown();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeaderSearch);
  } else {
    initHeaderSearch();
  }
})();
