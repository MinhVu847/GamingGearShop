/**
 * DANH MỤC BÀN PHÍM - PHONG CÁCH XANH (WORLDGEAR)
 * File: js/keyboard-category.js
 * Tính năng:
 * - Lấy dữ liệu bàn phím (category === 'keyboard') từ js/product.js
 * - Lọc đa điều kiện (Thương hiệu, Layout, Loại switch, Kết nối, Giá, Tìm kiếm)
 * - Sắp xếp (Nổi bật, Giá tăng/giảm, Mới nhất)
 * - Phân trang động + Đổi màu swatch + Drawer bộ lọc trên mobile
 */

(function () {
  'use strict';

  const ITEMS_PER_PAGE = 6;

  // ===================== NGUỒN DỮ LIỆU TỪ PRODUCT.JS =====================
  function getKeyboardProducts() {
    const all = Array.isArray(window.ALL_PRODUCTS) ? window.ALL_PRODUCTS : [];
    return all.filter((p) => p.category === 'keyboard');
  }

  // ===================== TRẠNG THÁI BỘ LỌC & PHÂN TRANG =====================
  const state = {
    brands: [],
    layouts: [],
    switchTypes: [],
    connections: [],
    priceRange: '',
    search: '',
    sort: 'featured',
    currentPage: 1
  };

  // ===================== DOM ELEMENTS =====================
  let gridEl, resultCountEl, chipsEl, paginationEl, sortSelectEl, resetBtnEl, sidebarEl;

  document.addEventListener('DOMContentLoaded', () => {
    gridEl = document.querySelector('.catalog-grid');
    resultCountEl = document.querySelector('.result-count');
    chipsEl = document.querySelector('.active-filter-chips');
    paginationEl = document.querySelector('.catalog-pagination');
    sortSelectEl = document.querySelector('.sort-select');
    resetBtnEl = document.querySelector('.filter-reset-btn');
    sidebarEl = document.querySelector('.filter-sidebar');

    if (!gridEl) return;

    bindFilterEvents();
    bindSortAndPagination();
    bindSearchInput();
    bindMobileFilterDrawer();
    bindCardClicks();
    render();
  });

  // ===================== LỌC & SẮP XẾP =====================
  function normalizeSearchText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function getFilteredProducts() {
    let list = getKeyboardProducts().filter((p) => {
      if (state.brands.length && !state.brands.includes(p.brand)) return false;
      if (state.layouts.length && !state.layouts.includes(p.layout)) return false;
      if (state.switchTypes.length && !state.switchTypes.includes(p.switchType)) return false;
      if (state.connections.length && !state.connections.includes(p.connection)) return false;

      if (state.priceRange === 'under-3.5m' && p.price >= 3500000) return false;
      if (state.priceRange === '3.5m-5m' && (p.price < 3500000 || p.price > 5000000)) return false;
      if (state.priceRange === 'over-5m' && p.price <= 5000000) return false;

      if (state.search) {
        const q = normalizeSearchText(state.search);
        const name = normalizeSearchText(p.name);
        const subtitle = normalizeSearchText(p.subtitle);
        if (!name.includes(q) && !subtitle.includes(q)) return false;
      }

      return true;
    });

    switch (state.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        break;
    }

    return list;
  }

  // ===================== RENDER GIAO DIỆN =====================
  function render() {
    const filtered = getFilteredProducts();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));

    if (state.currentPage > totalPages) state.currentPage = 1;

    const startIdx = (state.currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    renderResultCount(total, startIdx, pageItems.length);
    renderFilterChips();
    renderProductGrid(pageItems);
    renderPagination(totalPages);
  }

  function renderResultCount(total, startIdx, count) {
    if (!resultCountEl) return;
    if (total === 0) {
      resultCountEl.textContent = 'Không tìm thấy sản phẩm nào';
      return;
    }
    const from = startIdx + 1;
    const to = startIdx + count;
    resultCountEl.textContent = `Hiển thị ${from}–${to} / ${total} sản phẩm`;
  }

  function renderProductGrid(items) {
    if (items.length === 0) {
      gridEl.innerHTML = `
        <div class="catalog-empty">
          <i class="fa-solid fa-keyboard"></i>
          <h4>Không có bàn phím nào khớp bộ lọc</h4>
          <p>Thử bỏ bớt điều kiện lọc hoặc nhấn đặt lại để xem tất cả sản phẩm.</p>
          <button type="button" class="btn-reset-empty" id="emptyResetBtn">Xem tất cả bàn phím</button>
        </div>
      `;
      const emptyBtn = document.getElementById('emptyResetBtn');
      if (emptyBtn) emptyBtn.addEventListener('click', resetAllFilters);
      return;
    }

    gridEl.innerHTML = items.map(createProductCardHTML).join('');
  }

  function createProductCardHTML(p) {
    let badgeHTML = '';
    if (p.badge) {
      const cls = p.badgeType === 'sale' ? 'badge-sale' : 'badge-new';
      badgeHTML = `<span class="${cls}">${p.badge}</span>`;
    }

    const oldPriceHTML = p.oldPrice
      ? `<span class="product-price-old">${formatPrice(p.oldPrice)}</span>`
      : '';

    const colors = Array.isArray(p.colors) ? p.colors : [];
    const specs = Array.isArray(p.specs) ? p.specs : [];
    const specBadgeText = p.specBadge || p.layout || '';
    const specBadgeHTML = specBadgeText ? `<span class="badge-spec">${specBadgeText}</span>` : '';
    const effectiveStatus =
      typeof p.stock === 'number' && p.stock <= 0 ? 'Hết hàng' : p.status || 'Sẵn hàng';

    const swatchesHTML = colors.length
      ? colors
          .map(
            (c, idx) => `
          <div class="color-thumb ${idx === 0 ? 'active' : ''}" title="${c.label}" data-img="${c.img}">
            <img src="${c.img}" alt="${c.label}">
          </div>`
          )
          .join('')
      : '';

    return `
      <div class="product-card" data-id="${p.id}">
        ${badgeHTML}
        ${specBadgeHTML}
        <div class="product-image">
          <img src="${p.image}" alt="${p.name}">
          <button class="btn-quick-add" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">+ Chọn nhanh</button>
        </div>
        <div class="product-info">
          <h3 class="product-name">${p.name}</h3>
          <p class="product-subtext">${p.subtitle || ''}</p>
          <div class="mouse-specs-line">
            ${specs.map((s) => `<span class="spec-tag">${s}</span>`).join('')}
          </div>
          <div class="product-meta">
            <div class="price-group">
              <span class="product-price">${formatPrice(p.price)}</span>
              ${oldPriceHTML}
            </div>
            <div class="product-rating"><span>${p.rating || '5.0'}</span> <i class="fa-solid fa-star"></i></div>
          </div>
          <div class="product-status">
            ${swatchesHTML}
            <span class="status-tag">${effectiveStatus}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderPagination(totalPages) {
    if (!paginationEl) return;
    if (totalPages <= 1) {
      paginationEl.innerHTML = `
        <button type="button" class="page-btn active" data-page="1">1</button>
      `;
      return;
    }

    let html = `
      <button type="button" class="page-btn" data-page="${state.currentPage - 1}" ${state.currentPage === 1 ? 'disabled' : ''} aria-label="Trang trước">
        <i class="fa-solid fa-chevron-left"></i>
      </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
      html += `
        <button type="button" class="page-btn ${i === state.currentPage ? 'active' : ''}" data-page="${i}">${i}</button>
      `;
    }

    html += `
      <button type="button" class="page-btn" data-page="${state.currentPage + 1}" ${state.currentPage === totalPages ? 'disabled' : ''} aria-label="Trang sau">
        <i class="fa-solid fa-chevron-right"></i>
      </button>
    `;

    paginationEl.innerHTML = html;
  }

  function renderFilterChips() {
    if (!chipsEl) return;
    const chips = [];

    const labels = {
      '65%': 'Layout 65%',
      '75%': 'Layout 75%',
      TKL: 'Layout TKL',
      he: 'Switch Từ tính (HE)',
      mechanical: 'Switch Cơ / Low-Profile',
      'wired-8k': 'Có dây 8K Hz',
      'tri-mode': 'Tri-Mode Không dây',
      'under-3.5m': 'Dưới 3.5tr',
      '3.5m-5m': '3.5tr – 5tr',
      'over-5m': 'Trên 5tr'
    };

    state.brands.forEach((v) => chips.push({ group: 'brands', value: v, text: v }));
    state.layouts.forEach((v) => chips.push({ group: 'layouts', value: v, text: labels[v] || v }));
    state.switchTypes.forEach((v) => chips.push({ group: 'switchTypes', value: v, text: labels[v] || v }));
    state.connections.forEach((v) => chips.push({ group: 'connections', value: v, text: labels[v] || v }));
    if (state.priceRange) chips.push({ group: 'priceRange', value: state.priceRange, text: labels[state.priceRange] });
    if (state.search) chips.push({ group: 'search', value: state.search, text: `Tìm: "${state.search}"` });

    chipsEl.innerHTML = chips
      .map(
        (c) => `
      <span class="filter-chip">
        ${c.text}
        <button type="button" data-remove-group="${c.group}" data-remove-value="${c.value}" aria-label="Bỏ lọc">&times;</button>
      </span>
    `
      )
      .join('');
  }

  // ===================== SỰ KIỆN =====================
  function bindFilterEvents() {
    if (!sidebarEl) return;

    sidebarEl.addEventListener('change', () => {
      syncStateFromSidebar();
      state.currentPage = 1;
      render();
    });

    if (resetBtnEl) {
      resetBtnEl.addEventListener('click', resetAllFilters);
    }

    if (chipsEl) {
      chipsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-remove-group]');
        if (!btn) return;
        const group = btn.dataset.removeGroup;
        const val = btn.dataset.removeValue;

        if (group === 'priceRange') {
          state.priceRange = '';
          sidebarEl.querySelectorAll('input[name="price-range"]').forEach((r) => (r.checked = false));
        } else if (group === 'search') {
          state.search = '';
          const searchInput = document.querySelector('.search-box input');
          if (searchInput) searchInput.value = '';
        } else {
          state[group] = state[group].filter((item) => item !== val);
          const cb = sidebarEl.querySelector(`input[data-filter-group="${group}"][value="${val}"]`);
          if (cb) cb.checked = false;
        }

        state.currentPage = 1;
        render();
      });
    }
  }

  function syncStateFromSidebar() {
    const groups = ['brands', 'layouts', 'switchTypes', 'connections'];
    groups.forEach((g) => {
      state[g] = Array.from(sidebarEl.querySelectorAll(`input[data-filter-group="${g}"]:checked`)).map((el) => el.value);
    });

    const priceRadio = sidebarEl.querySelector('input[name="price-range"]:checked');
    state.priceRange = priceRadio ? priceRadio.value : '';
  }

  function resetAllFilters() {
    if (sidebarEl) {
      sidebarEl.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach((el) => (el.checked = false));
    }
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) searchInput.value = '';

    state.brands = [];
    state.layouts = [];
    state.switchTypes = [];
    state.connections = [];
    state.priceRange = '';
    state.search = '';
    state.currentPage = 1;
    render();
  }

  function bindSortAndPagination() {
    if (sortSelectEl) {
      sortSelectEl.addEventListener('change', (e) => {
        state.sort = e.target.value;
        state.currentPage = 1;
        render();
      });
    }

    if (paginationEl) {
      paginationEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.page-btn[data-page]');
        if (!btn || btn.disabled) return;
        const page = Number(btn.dataset.page);
        if (!page || page === state.currentPage) return;

        state.currentPage = page;
        render();

        const catalogSection = document.querySelector('.catalog-section');
        if (catalogSection) {
          catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  function bindSearchInput() {
    const searchInput = document.querySelector('.search-box input');
    if (!searchInput) return;

    const urlQuery = new URLSearchParams(window.location.search).get('q');
    if (urlQuery && urlQuery.trim()) {
      state.search = urlQuery.trim();
      searchInput.value = state.search;
    }

    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value.trim();
      state.currentPage = 1;
      render();
    });
  }

  function bindCardClicks() {
    document.addEventListener('click', (e) => {
      const thumb = e.target.closest('.color-thumb');
      if (thumb) {
        const card = thumb.closest('.product-card');
        const mainImg = card?.querySelector('.product-image img');
        const newSrc = thumb.dataset.img;
        if (mainImg && newSrc) mainImg.src = newSrc;

        card.querySelectorAll('.color-thumb').forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
        return;
      }

      const imgBox = e.target.closest('.catalog-grid .product-image, .accessories-strip .product-image');
      if (!imgBox || e.target.closest('.btn-quick-add')) return;

      const card = imgBox.closest('.product-card');
      const productId = card?.dataset.id;
      if (!productId) return;

      const all = Array.isArray(window.ALL_PRODUCTS) ? window.ALL_PRODUCTS : [];
      const found = all.find((item) => item.id === productId);
      if (found) {
        try {
          sessionStorage.setItem('pcx_preview_product', JSON.stringify(found));
        } catch (err) {}
      }
      window.location.href = `product-detail.html?id=${encodeURIComponent(productId)}`;
    });
  }

  function bindMobileFilterDrawer() {
    const mobileBtn = document.querySelector('.mobile-filter-btn');
    if (!mobileBtn || !sidebarEl) return;

    mobileBtn.addEventListener('click', () => {
      sidebarEl.classList.toggle('is-open');
    });
  }

  function formatPrice(num) {
    return num.toLocaleString('vi-VN') + 'đ';
  }
})();
