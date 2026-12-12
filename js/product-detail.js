/**
 * LOGIC RENDER TRANG CHI TIẾT SẢN PHẨM - PHONG CÁCH XANH (WORLDGEAR)
 * File: js/product-detail.js
 * Đọc ?id=... từ URL, lấy dữ liệu từ js/product.js và render ra product-detail.html
 */

(function () {
  'use strict';

  function formatVND(amount) {
    return Number(amount).toLocaleString('vi-VN') + 'đ';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getPreviewFallback(productId) {
    if (!productId) return null;
    try {
      const raw = sessionStorage.getItem('pcx_preview_product');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.id === productId ? parsed : null;
    } catch (err) {
      return null;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const mainEl = document.getElementById('pdMain');
    if (!mainEl || typeof window.getProductById !== 'function') return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = window.getProductById(productId) || getPreviewFallback(productId);

    // Không tìm thấy sản phẩm
    if (!product) {
      mainEl.innerHTML = `
        <div class="container">
          <div class="pd-not-found">
            <h2>Không tìm thấy sản phẩm</h2>
            <p>Sản phẩm bạn đang tìm không tồn tại hoặc đường dẫn không hợp lệ.</p>
            <a href="mousecategory.html">Quay lại danh mục Chuột Gaming</a>
          </div>
        </div>
      `;
      return;
    }

    // Trạng thái đang chọn trên trang
    let selectedColor =
      Array.isArray(product.colors) && product.colors.length > 0
        ? product.colors[0]
        : null;
    let currentImage = (selectedColor && selectedColor.img) || product.image;

    // 1. Tiêu đề trang & Breadcrumb
    document.title = `${product.name} - Phong Cách Xanh`;
    const breadcrumbEl = document.getElementById('pdBreadcrumb');
    if (breadcrumbEl) {
      const catName = product.categoryName || 'Gaming Gear';
      const catUrl = product.categoryUrl || 'mousecategory.html';
      breadcrumbEl.innerHTML = `
        <a href="index.html">Trang chủ</a>
        <span>/</span>
        <a href="${escapeHtml(catUrl)}">${escapeHtml(catName)}</a>
        <span>/</span>
        <span class="current">${escapeHtml(product.name)}</span>
      `;
    }

    // 2. Gallery ảnh + Thumbnail dọc
    const mainImgEl = document.getElementById('pdMainImg');
    const thumbsEl = document.getElementById('pdThumbs');
    const badgeEl = document.getElementById('pdBadge');

    if (mainImgEl) {
      mainImgEl.src = currentImage;
      mainImgEl.alt = product.name;
    }

    if (badgeEl && product.badge) {
      badgeEl.textContent = product.badge;
      badgeEl.className = `pd-badge ${product.badgeType === 'sale' ? 'sale' : 'new'}`;
      badgeEl.style.display = 'inline-block';
    }

    // Gom ảnh gallery + ảnh các biến thể màu (tránh trùng lặp)
    const galleryImages = [];
    if (Array.isArray(product.gallery)) {
      product.gallery.forEach((src) => {
        if (src && !galleryImages.includes(src)) galleryImages.push(src);
      });
    }
    if (Array.isArray(product.colors)) {
      product.colors.forEach((c) => {
        if (c.img && !galleryImages.includes(c.img)) galleryImages.push(c.img);
      });
    }
    if (galleryImages.length === 0 && product.image) {
      galleryImages.push(product.image);
    }

    function setActiveMainImage(src) {
      currentImage = src;
      if (mainImgEl) mainImgEl.src = src;
      if (thumbsEl) {
        thumbsEl.querySelectorAll('.pd-thumb-btn').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.img === src);
        });
      }
    }

    if (thumbsEl) {
      thumbsEl.innerHTML = galleryImages
        .map(
          (src, idx) => `
          <button type="button" class="pd-thumb-btn ${src === currentImage || (idx === 0 && !galleryImages.includes(currentImage)) ? 'active' : ''}" data-img="${escapeHtml(src)}" aria-label="Xem ảnh ${idx + 1}">
            <img src="${escapeHtml(src)}" alt="${escapeHtml(product.name)}">
          </button>
        `
        )
        .join('');

      thumbsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.pd-thumb-btn');
        if (!btn) return;
        setActiveMainImage(btn.dataset.img);
      });
    }

    const zoomBtn = document.getElementById('pdZoomBtn');
    const lightboxEl = document.getElementById('pdLightbox');
    const lightboxImg = document.getElementById('pdLightboxImg');
    const lightboxClose = document.getElementById('pdLightboxClose');

    if (zoomBtn && lightboxEl && lightboxImg) {
      const closeLightbox = () => {
        lightboxEl.classList.remove('is-open');
        lightboxEl.setAttribute('aria-hidden', 'true');
      };

      zoomBtn.addEventListener('click', () => {
        lightboxImg.src = currentImage;
        lightboxImg.alt = product.name;
        lightboxEl.classList.add('is-open');
        lightboxEl.setAttribute('aria-hidden', 'false');
      });

      if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
      }

      lightboxEl.addEventListener('click', (e) => {
        if (e.target === lightboxEl) closeLightbox();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxEl.classList.contains('is-open')) {
          closeLightbox();
        }
      });
    }

    // 3. Điểm nổi bật dưới ảnh
    const highlightsBox = document.getElementById('pdHighlightsBox');
    const highlightsList = document.getElementById('pdHighlights');
    if (highlightsBox && highlightsList) {
      if (Array.isArray(product.highlights) && product.highlights.length > 0) {
        highlightsList.innerHTML = product.highlights
          .map((text) => `<li>${escapeHtml(text)}</li>`)
          .join('');
      } else {
        highlightsBox.style.display = 'none';
      }
    }

    // 4. Thông tin cột phải
    const brandEl = document.getElementById('pdBrand');
    const nameEl = document.getElementById('pdName');
    const subtitleEl = document.getElementById('pdSubtitle');
    const ratingEl = document.getElementById('pdRating');
    const statusEl = document.getElementById('pdStatus');
    const priceEl = document.getElementById('pdPrice');
    const oldPriceEl = document.getElementById('pdOldPrice');
    const discountTagEl = document.getElementById('pdDiscountTag');

    if (brandEl) brandEl.textContent = product.brand || '';
    if (nameEl) nameEl.textContent = product.name;
    if (subtitleEl) subtitleEl.textContent = product.subtitle || '';

    if (ratingEl) {
      const reviewText = product.reviewCount ? ` (${product.reviewCount} đánh giá)` : '';
      ratingEl.innerHTML = `<i class="fa-solid fa-star"></i> ${escapeHtml(product.rating || '5.0')}${reviewText}`;
    }

    if (statusEl) {
      statusEl.textContent = product.status || 'Sẵn hàng';
      if (String(product.status).toLowerCase().includes('hết')) {
        statusEl.classList.add('out-of-stock');
      }
    }

    if (priceEl) priceEl.textContent = formatVND(product.price);
    if (oldPriceEl && product.oldPrice && product.oldPrice > product.price) {
      oldPriceEl.textContent = formatVND(product.oldPrice);
      oldPriceEl.style.display = 'inline';

      if (discountTagEl) {
        const percent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
        discountTagEl.textContent = `Tiết kiệm ${percent}%`;
        discountTagEl.style.display = 'inline-block';
      }
    }

    // 5. Chọn màu sắc
    const colorGroupEl = document.getElementById('pdColorGroup');
    const colorNameEl = document.getElementById('pdSelectedColorName');
    const colorsEl = document.getElementById('pdColors');

    if (colorGroupEl && colorsEl) {
      if (Array.isArray(product.colors) && product.colors.length > 0) {
        if (colorNameEl) colorNameEl.textContent = selectedColor.label;
        colorsEl.innerHTML = product.colors
          .map(
            (c, idx) => `
            <button type="button" class="pd-swatch-btn ${idx === 0 ? 'active' : ''}" data-index="${idx}">
              <span class="pd-swatch-dot" style="background-color: ${escapeHtml(c.hex || '#e5e7eb')};"></span>
              <span>${escapeHtml(c.label)}</span>
            </button>
          `
          )
          .join('');

        colorsEl.addEventListener('click', (e) => {
          const btn = e.target.closest('.pd-swatch-btn');
          if (!btn) return;
          const idx = Number(btn.dataset.index);
          selectedColor = product.colors[idx];

          colorsEl.querySelectorAll('.pd-swatch-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');

          if (colorNameEl) colorNameEl.textContent = selectedColor.label;
          if (selectedColor.img) setActiveMainImage(selectedColor.img);
        });
      } else {
        colorGroupEl.style.display = 'none';
      }
    }

    // 6. Số lượng & Mua ngay - Giao nhanh (kết nối order-mock.js)
    const qtyInput = document.getElementById('pdQtyInput');
    const qtyMinus = document.getElementById('pdQtyMinus');
    const qtyPlus = document.getElementById('pdQtyPlus');
    const addToCartBtn = document.getElementById('pdAddToCartBtn');

    function getQty() {
      const val = parseInt(qtyInput?.value, 10);
      return Number.isNaN(val) || val < 1 ? 1 : Math.min(val, 99);
    }

    if (qtyMinus && qtyInput) {
      qtyMinus.addEventListener('click', () => {
        qtyInput.value = Math.max(1, getQty() - 1);
      });
    }

    if (qtyPlus && qtyInput) {
      qtyPlus.addEventListener('click', () => {
        qtyInput.value = Math.min(99, getQty() + 1);
      });
    }

    if (qtyInput) {
      qtyInput.addEventListener('change', () => {
        qtyInput.value = getQty();
      });
    }

    function triggerOrderMockAdd() {
      const qty = getQty();
      const variantLabel = selectedColor ? ` (${selectedColor.label})` : '';
      const itemId = selectedColor ? `${product.id}-${selectedColor.label}` : product.id;
      const itemName = `${product.name}${variantLabel}`;

      // Tạo proxy khớp selector của js/order-mock.js để mở modal giỏ hàng đồng bộ
      const proxyCard = document.createElement('div');
      proxyCard.className = 'product-card';
      proxyCard.style.display = 'none';
      proxyCard.innerHTML = `
        <div class="product-image"><img src="${escapeHtml(currentImage)}" alt=""></div>
        <button type="button" class="btn-quick-add"
          data-id="${escapeHtml(itemId)}"
          data-name="${escapeHtml(itemName)}"
          data-price="${Number(product.price)}"></button>
      `;
      document.body.appendChild(proxyCard);

      const quickBtn = proxyCard.querySelector('.btn-quick-add');
      for (let i = 0; i < qty; i++) {
        quickBtn.click();
      }
      proxyCard.remove();
    }

    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', triggerOrderMockAdd);
    }

    // 7. Phần 2: Giới thiệu & Bảng thông số kỹ thuật
    const overviewSection = document.getElementById('pdOverviewSection');
    const taglineEl = document.getElementById('pdTagline');
    const taglineDescEl = document.getElementById('pdTaglineDesc');
    const detailSpecsEl = document.getElementById('pdDetailSpecs');

    const hasSpecs = Array.isArray(product.detailSpecs) && product.detailSpecs.length > 0;
    if (overviewSection && (product.tagline || hasSpecs)) {
      if (taglineEl) taglineEl.textContent = product.tagline || product.name;
      if (taglineDescEl) taglineDescEl.textContent = product.taglineDesc || product.subtitle || '';
      if (detailSpecsEl && hasSpecs) {
        detailSpecsEl.innerHTML = product.detailSpecs
          .map(
            (row) => `
            <tr>
              <th>${escapeHtml(row.label)}</th>
              <td>${escapeHtml(row.value)}</td>
            </tr>
          `
          )
          .join('');
      }
    } else if (overviewSection) {
      overviewSection.style.display = 'none';
    }

    // 8. Phần 3: Thanh 3 thông số nổi bật
    const metricsBanner = document.getElementById('pdMetricsBanner');
    const metricsGrid = document.getElementById('pdKeyMetrics');
    if (metricsBanner && metricsGrid) {
      if (Array.isArray(product.keyMetrics) && product.keyMetrics.length > 0) {
        metricsGrid.innerHTML = product.keyMetrics
          .map(
            (m) => `
            <div class="pd-metric-item">
              <div class="pd-metric-value">${escapeHtml(m.value)}</div>
              <div class="pd-metric-label">${escapeHtml(m.label)}</div>
            </div>
          `
          )
          .join('');
      } else {
        metricsBanner.style.display = 'none';
      }
    }

    // 9. Phần 4: Khối Zig-zag tính năng nổi bật (tùy chọn)
    const featuresSection = document.getElementById('pdFeaturesSection');
    const featureBlocksEl = document.getElementById('pdFeatureBlocks');
    if (featuresSection && featureBlocksEl) {
      if (Array.isArray(product.featureBlocks) && product.featureBlocks.length > 0) {
        featureBlocksEl.innerHTML = product.featureBlocks
          .map(
            (block) => `
            <div class="pd-feature-row">
              <div class="pd-feature-media">
                <img src="${escapeHtml(block.image || product.image)}" alt="${escapeHtml(block.title)}">
              </div>
              <div class="pd-feature-card">
                <h3>${escapeHtml(block.title)}</h3>
                <p>${escapeHtml(block.desc)}</p>
              </div>
            </div>
          `
          )
          .join('');
      } else {
        featuresSection.style.display = 'none';
      }
    }

    // 10. Phần 5: Có thể bạn thích
    const relatedSection = document.getElementById('pdRelatedSection');
    const relatedGrid = document.getElementById('pdRelatedGrid');
    if (relatedSection && relatedGrid && typeof window.getRelatedProducts === 'function') {
      const related = window.getRelatedProducts(product, 4);
      if (related.length > 0) {
        relatedGrid.innerHTML = related
          .map(
            (item) => `
            <a href="product-detail.html?id=${encodeURIComponent(item.id)}" class="pd-related-card">
              <div class="pd-related-thumb">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
              </div>
              <div class="pd-related-brand">${escapeHtml(item.brand)}</div>
              <div class="pd-related-name">${escapeHtml(item.name)}</div>
              <div class="pd-related-price">${formatVND(item.price)}</div>
            </a>
          `
          )
          .join('');
      } else {
        relatedSection.style.display = 'none';
      }
    }
  });
})();
