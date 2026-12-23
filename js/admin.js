/**
 * TRANG QUẢN TRỊ HỆ THỐNG - PHONG CÁCH XANH
 * File: js/admin.js
 * Chức năng: Điều hướng menu, Thống kê doanh thu/bài viết, Quản lý bài viết (CRUD)
 */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    ORDERS: 'pcx_orders',
    USERS: 'pcx_users',
    ARTICLES: 'pcx_articles'
  };

  // Dữ liệu bài viết mặc định đồng bộ từ trang articles.html
  const DEFAULT_ARTICLES = [
    {
      id: 'art-01',
      title: 'Lót Chuột Chơi Game Khác Gì Lót Chuột Văn Phòng? Đừng Nghĩ "Loại Nào Cũng Như Nhau"',
      category: 'Hướng dẫn',
      excerpt: 'Nhiều bạn đã sắm một con chuột gaming xịn sò, cảm biến đỉnh cao, giá cả triệu bạc nhưng lại đặt lên bề mặt không phù hợp...',
      content: 'Sự khác biệt về bề mặt vải, độ đồng đều sợi dệt, đế cao su Poron chống trượt và độ dày là yếu tố quyết định độ ổn định khi vẩy chuột.',
      image: 'img/Articles/lot-chuot-gaming.webp',
      readTime: '4 phút đọc',
      date: '20 Thg 3, 2026',
      views: 1840,
      status: 'published',
      featured: true
    },
    {
      id: 'art-02',
      title: 'Tại Sao Lót Chuột Kính Cần Sử Dụng Feet Chuột Mới?',
      category: 'Hướng dẫn',
      excerpt: 'Lót chuột kính mang lại trải nghiệm di chuột mượt mà nhờ bề mặt cứng, độ ma sát thấp và khả năng duy trì tốc độ di chuyển ổn định...',
      content: 'Bề mặt kính cứng làm mòn feet PTFE tiêu chuẩn nhanh hơn, do đó nên dùng feet dot PTFE chuyên dụng hoặc feet UHMWPE.',
      image: 'img/Articles/Kyomi-jane.webp',
      readTime: '5 phút đọc',
      date: '3 Thg 11, 2025',
      views: 1290,
      status: 'published',
      featured: false
    },
    {
      id: 'art-03',
      title: 'Tai nghe IEM chơi game là gì? Chọn WLmouse YU hay HUAN?',
      category: 'So sánh',
      excerpt: 'Tai nghe IEM (in-ear monitor) là mẫu tai nghe nhét sâu vào ống tai, gọn và cách âm thụ động khá mạnh cho game thủ FPS...',
      content: 'So sánh chi tiết dải âm, âm trường định hướng bước chân và cấu hình driver giữa hai mẫu IEM gaming nổi bật từ WLmouse.',
      image: 'img/Articles/wlmouse-huan-iem-tai-nghe-in-ear-ch-i-game-co-mic-9-driver-1213251568.webp',
      readTime: '8 phút đọc',
      date: '1 Thg 11, 2025',
      views: 980,
      status: 'published',
      featured: false
    },
    {
      id: 'art-04',
      title: 'Pulsar ZywOo The Chosen Mouse Gen.3 khác Gen.2 thế nào? Nên chọn bản nào?',
      category: 'So sánh',
      excerpt: 'Pulsar ZywOo The Chosen Mouse là dòng chuột gaming công thái học mà Pulsar hợp tác thiết kế cùng siêu sao CS2 ZywOo...',
      content: 'Phân tích thay đổi về trọng lượng, cảm biến XS-1, switch quang học và cảm giác cầm nắm giữa hai thế hệ.',
      image: 'img/Articles/pulsar-x-zywoo-the-chosen-mouse-gen-3-chu-t-ergonomic-kem-dongle-8k-1265023180.webp',
      readTime: '8 phút đọc',
      date: '9 Thg 10, 2025',
      views: 1520,
      status: 'published',
      featured: false
    },
    {
      id: 'art-05',
      title: 'Driver và app chuột theo hãng: Pulsar, Lamzu, WLmouse, Scyrox và các hãng khác',
      category: 'Hướng dẫn',
      excerpt: 'Mỗi hãng chuột có phần mềm riêng để chỉnh DPI, polling rate, LOD, nút bấm và cập nhật firmware. Nhiều hãng đã chuyển sang web driver...',
      content: 'Tổng hợp link tải chính thức và hướng dẫn sử dụng web driver không cần cài đặt của các hãng chuột siêu nhẹ phổ biến.',
      image: 'img/Articles/driver-chuot-theo-hang-pulsar-x2-v3.avif',
      readTime: '7 phút đọc',
      date: '6 Thg 10, 2025',
      views: 2150,
      status: 'published',
      featured: false
    },
    {
      id: 'art-06',
      title: 'So sánh Scyrox V6S và V8S: nên chọn chuột gaming đối xứng 8K nào?',
      category: 'So sánh',
      excerpt: 'Hai mẫu dùng chung cảm biến PAW3950X, chung MCU Nordic và hỗ trợ 8000Hz, nhưng khác biệt rõ rệt về độ cong lưng chuột...',
      content: 'V6S phù hợp kiểu cầm Relaxed Claw / Palm nhẹ, trong khi V8S có phần lưng dồn ra sau tối ưu cho Claw Grip.',
      image: 'img/Articles/scyrox-v6s-chu-t-d-i-x-ng-kem-dongle-8k-1263058846.avif',
      readTime: '7 phút đọc',
      date: '23 Thg 10, 2025',
      views: 1640,
      status: 'published',
      featured: false
    },
    {
      id: 'art-07',
      title: 'Pulsar Xlite v4 eS vs. Pulsar eS Xlite + VAXEE: Những thay đổi đáng chú ý',
      category: 'Đánh giá',
      excerpt: 'Pulsar eS Xlite + VAXEE giữ lại kiểu dáng công thái học quen thuộc của dòng Xlite, đồng thời cải tiến độ hoàn thiện vỏ và click...',
      content: 'Đánh giá trải nghiệm thực tế và những tinh chỉnh phần cứng từ sự kết hợp giữa Pulsar và VAXEE.',
      image: 'img/Articles/eS_Xlite_Gallery_Images_01_copy.webp',
      readTime: '5 phút đọc',
      date: '20 Thg 10, 2025',
      views: 870,
      status: 'published',
      featured: false
    },
    {
      id: 'art-08',
      title: 'Wooting 80HE vs 80HE+: Có gì thay đổi giữa hai phiên bản?',
      category: 'So sánh',
      excerpt: 'Với sự ra mắt của Wooting 80HE+, nhiều người thắc mắc phiên bản mới cải thiện những gì so với bản 80HE nguyên bản...',
      content: 'Điểm qua nâng cấp về Lekker v2 switch, tiêu âm case, độ ổn định Rapid Trigger và tùy chọn vật liệu vỏ.',
      image: 'img/Articles/wooting-1200-800-px.webp',
      readTime: '5 phút đọc',
      date: '19 Thg 10, 2025',
      views: 1930,
      status: 'published',
      featured: false
    },
    {
      id: 'art-09',
      title: 'Ghế công thái học: Lợi ích, cách chọn và khám phá Okamura Nhật Bản',
      category: 'Đánh giá',
      excerpt: 'Dù làm việc tại văn phòng hay chơi game nhiều giờ, chiếc ghế bạn sử dụng mỗi ngày ảnh hưởng trực tiếp đến cột sống và sự tập trung...',
      content: 'Tìm hiểu các tiêu chuẩn ghế công thái học và dòng Okamura Sabrina / Contessa cao cấp từ Nhật Bản.',
      image: 'img/Articles/Sabrina_pc.avif',
      readTime: '8 phút đọc',
      date: '17 Thg 10, 2025',
      views: 740,
      status: 'published',
      featured: false
    },
    {
      id: 'art-10',
      title: 'Chuột Gaming Rapid Trigger hoạt động như thế nào?',
      category: 'Tin tức',
      excerpt: 'Rapid Trigger từng được biết đến nhiều trên bàn phím Hall Effect, nhưng công nghệ này hiện đã xuất hiện trên chuột gaming thế hệ mới...',
      content: 'Cơ chế cảm ứng từ trường giúp reset điểm nhận click ngay khi thả ngón tay, giảm độ trễ phản xạ trong game FPS.',
      image: 'img/Articles/logitech-g-pro-x3-superstrike-1200px.avif',
      readTime: '5 phút đọc',
      date: '9 Thg 10, 2025',
      views: 1410,
      status: 'published',
      featured: false
    },
    {
      id: 'art-11',
      title: 'Khi nam châm gây ảnh hưởng đến bàn phím Hall Effect',
      category: 'Tin tức',
      excerpt: 'Giải thích cách nhiễu từ trường từ phụ kiện xung quanh có thể ảnh hưởng đến cảm biến Hall Effect trên bàn phím như Wooting 60HE+...',
      content: 'Lưu ý khi đặt điện thoại có MagSafe, loa hoặc giá đỡ nam châm gần bàn phím từ tính và cách hiệu chỉnh lại.',
      image: 'img/Articles/magnet_on_keyboard_copy_16c613d7-ff5a-4a54-a1df-99e84a5b84cc.webp',
      readTime: '5 phút đọc',
      date: '29 Thg 9, 2025',
      views: 680,
      status: 'draft',
      featured: false
    }
  ];

  const PLACEHOLDER_META = {
    settings: {
      icon: 'fa-solid fa-sliders',
      title: 'Cài Đặt Hệ Thống',
      desc: 'Thiết lập thông tin cửa hàng Phong Cách Xanh, cấu hình thanh toán và thông báo.'
    }
  };

  const CATEGORY_META = {
    mouse: { name: 'Chuột Gaming', url: 'mousecategory.html' },
    keyboard: { name: 'Bàn phím', url: 'keyboardcategory.html' },
    mousepad: { name: 'Lót chuột', url: 'mousepadcategory.html' },
    headset: { name: 'Tai nghe', url: 'headphonescategory.html' },
    accessory: { name: 'Phụ kiện', url: 'mouseAccessorycategory.html' }
  };

  let toastTimer = null;

  // ===================== TIỆN ÍCH DỮ LIỆU =====================
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getArticles() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ARTICLES);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(DEFAULT_ARTICLES));
        return [...DEFAULT_ARTICLES];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...DEFAULT_ARTICLES];
    } catch (e) {
      return [...DEFAULT_ARTICLES];
    }
  }

  function saveArticles(articles) {
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles));
  }

  function getProducts() {
    return Array.isArray(window.ALL_PRODUCTS) ? window.ALL_PRODUCTS : [];
  }

  function saveProducts(products) {
    if (typeof window.saveProductsData === 'function') {
      window.saveProductsData(products);
    } else {
      window.ALL_PRODUCTS = products;
      localStorage.setItem('pcx_products', JSON.stringify(products));
    }
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCurrency(value) {
    return `${Math.round(value || 0).toLocaleString('vi-VN')}₫`;
  }

  function formatTodayVi() {
    const now = new Date();
    return `${now.getDate()} Thg ${now.getMonth() + 1}, ${now.getFullYear()}`;
  }

  function showToast(message) {
    const toast = document.getElementById('adminToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  // ===================== ĐIỀU HƯỚNG SIDEBAR =====================
  function switchSection(sectionName) {
    const links = document.querySelectorAll('.sidebar-link[data-section]');
    links.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionName);
    });

    const sections = document.querySelectorAll('.admin-section');
    sections.forEach((sec) => sec.classList.remove('active'));

    if (
      sectionName === 'overview' ||
      sectionName === 'orders' ||
      sectionName === 'products' ||
      sectionName === 'users' ||
      sectionName === 'statistics' ||
      sectionName === 'articles'
    ) {
      const target = document.getElementById(`section-${sectionName}`);
      if (target) target.classList.add('active');
    } else {
      const placeholder = document.getElementById('section-placeholder');
      const meta = PLACEHOLDER_META[sectionName] || PLACEHOLDER_META.settings;
      if (placeholder) {
        document.getElementById('placeholderIcon').className = meta.icon;
        document.getElementById('placeholderTitle').textContent = meta.title;
        document.getElementById('placeholderDesc').textContent = meta.desc;
        placeholder.classList.add('active');
      }
    }

    if (sectionName === 'overview') renderOverview();
    if (sectionName === 'orders') renderOrdersTable();
    if (sectionName === 'products') renderProductsTable();
    if (sectionName === 'users') renderUsersTable();
    if (sectionName === 'statistics') renderStatistics();
    if (sectionName === 'articles') renderArticlesTable();
  }

  // ===================== TỔNG QUAN =====================
  function isCancelledOrder(ord) {
    return ord && (ord.status === 'Đã hủy' || ord.status === 'Giao thất bại');
  }

  function updateOrdersSidebarBadge() {
    const badge = document.getElementById('sidebarOrdersBadge');
    if (!badge) return;
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const pendingCount = orders.filter((o) => !o.status || o.status === 'Chờ xác nhận').length;
    if (pendingCount > 0) {
      badge.textContent = pendingCount;
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
  }

  function renderOverview() {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const users = loadJSON(STORAGE_KEYS.USERS, []);
    const articles = getArticles();
    const activeOrders = orders.filter((ord) => !isCancelledOrder(ord));
    const totalRevenue = activeOrders.reduce((sum, ord) => sum + (ord.total || 0), 0);

    document.getElementById('adminStatOrders').textContent = `${orders.length} đơn`;
    document.getElementById('adminStatRevenue').textContent = formatCurrency(totalRevenue);
    document.getElementById('adminStatArticles').textContent = `${articles.length} bài`;
    document.getElementById('adminStatUsers').textContent = `${users.length} tài khoản`;
    updateOrdersSidebarBadge();
  }

  // ===================== THỐNG KÊ =====================
  function renderStatistics() {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const activeOrders = orders.filter((ord) => !isCancelledOrder(ord));
    const articles = getArticles();
    const products = getProducts();
    const period = document.getElementById('statsPeriodFilter')?.value || '6m';

    const realRevenue = activeOrders.reduce((sum, ord) => sum + (ord.total || 0), 0);
    const avgOrder = activeOrders.length > 0 ? realRevenue / activeOrders.length : 0;
    const totalViews = articles.reduce((sum, art) => sum + (Number(art.views) || 0), 0);
    const activeProducts = products.filter((p) => p.status === 'Sẵn hàng' && Number(p.stock) > 0).length;

    document.getElementById('kpiTotalRevenue').textContent = formatCurrency(realRevenue);
    document.getElementById('kpiAvgOrder').textContent = formatCurrency(avgOrder);
    document.getElementById('kpiTotalProducts').textContent = `${activeProducts} / ${products.length} món`;
    document.getElementById('kpiArticleViews').textContent = totalViews.toLocaleString('vi-VN');

    renderRevenueChart(orders, period);
    renderArticleCategoryStats(articles);
    renderPaymentStats(orders);
    renderTopArticles(articles);
  }

  function renderRevenueChart(orders, period) {
    const container = document.getElementById('revenueBarChart');
    if (!container) return;

    const now = new Date();
    const monthCount = period === '12m' ? 12 : period === 'year' ? Math.max(now.getMonth() + 1, 6) : 6;
    const baselineMillions = [18.5, 24.2, 21.8, 29.4, 34.0, 27.6, 31.5, 36.2, 33.8, 41.0, 38.4, 45.2];

    const buckets = [];
    for (let i = monthCount - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = `T${d.getMonth() + 1}`;
      const isCurrent = i === 0;
      const realCurrentMillions = orders.reduce((s, o) => s + (o.total || 0), 0) / 1000000;
      const value = isCurrent && realCurrentMillions > 0
        ? Number(realCurrentMillions.toFixed(1))
        : baselineMillions[d.getMonth() % baselineMillions.length];
      buckets.push({ label, value });
    }

    const maxVal = Math.max(...buckets.map((b) => b.value), 1);
    container.innerHTML = buckets
      .map((item) => {
        const heightPct = Math.max(10, Math.round((item.value / maxVal) * 100));
        return `
          <div class="bar-col" title="${item.label}: ${item.value} triệu đồng">
            <span class="bar-value">${item.value}tr</span>
            <div class="bar-fill" style="height: ${heightPct}%"></div>
            <span class="bar-label">${item.label}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderArticleCategoryStats(articles) {
    const container = document.getElementById('articleCategoryStats');
    const badge = document.getElementById('articleCatTotal');
    if (!container) return;

    badge.textContent = `${articles.length} bài`;
    const categories = [
      { name: 'Hướng dẫn', fill: 'fill-green' },
      { name: 'So sánh', fill: 'fill-blue' },
      { name: 'Đánh giá', fill: 'fill-orange' },
      { name: 'Tin tức', fill: 'fill-purple' }
    ];

    const total = Math.max(articles.length, 1);
    container.innerHTML = categories
      .map((cat) => {
        const count = articles.filter((a) => a.category === cat.name).length;
        const pct = Math.round((count / total) * 100);
        return `
          <div class="stat-bar-item">
            <div class="stat-bar-top">
              <span>${cat.name}</span>
              <span>${count} bài (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${cat.fill}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderPaymentStats(orders) {
    const container = document.getElementById('paymentMethodStats');
    const badge = document.getElementById('paymentTotalOrders');
    if (!container) return;

    badge.textContent = `${orders.length} đơn`;
    if (orders.length === 0) {
      container.innerHTML = `
        <div class="admin-empty-state" style="padding: 20px 10px;">
          <p>Chưa có đơn hàng nào trong hệ thống. Dữ liệu sẽ tự cập nhật khi khách đặt hàng.</p>
        </div>
      `;
      return;
    }

    const methods = [
      { key: 'cod', label: 'Thanh toán khi nhận hàng (COD)', fill: 'fill-green' },
      { key: 'qr', label: 'Chuyển khoản VietQR', fill: 'fill-blue' },
      { key: 'card', label: 'Thẻ ATM / Visa / Mastercard', fill: 'fill-purple' }
    ];

    container.innerHTML = methods
      .map((m) => {
        const count = orders.filter((o) => (o.paymentMethod || 'cod') === m.key).length;
        const pct = Math.round((count / orders.length) * 100);
        return `
          <div class="stat-bar-item">
            <div class="stat-bar-top">
              <span>${m.label}</span>
              <span>${count} đơn (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${m.fill}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderTopArticles(articles) {
    const container = document.getElementById('topArticlesStats');
    if (!container) return;

    const top = [...articles]
      .sort((a, b) => (Number(b.views) || 0) - (Number(a.views) || 0))
      .slice(0, 5);

    if (top.length === 0) {
      container.innerHTML = '<p style="color:#94a3b8;font-size:13px;">Chưa có bài viết nào.</p>';
      return;
    }

    container.innerHTML = top
      .map(
        (art, idx) => `
        <div class="top-article-row">
          <div class="top-article-rank">${idx + 1}</div>
          <div class="top-article-info">
            <h4>${escapeHTML(art.title)}</h4>
            <span>${escapeHTML(art.category)} &bull; ${escapeHTML(art.date)}</span>
          </div>
          <div class="top-article-views">${(Number(art.views) || 0).toLocaleString('vi-VN')} lượt</div>
        </div>
      `
      )
      .join('');
  }

  // ===================== QUẢN LÝ SẢN PHẨM =====================
  function populateBrandFilter(products) {
    const select = document.getElementById('productBrandFilter');
    if (!select) return;
    const currentVal = select.value || 'all';
    const brands = Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b, 'vi')
    );

    select.innerHTML =
      '<option value="all">Tất cả hãng</option>' +
      brands.map((b) => `<option value="${escapeHTML(b)}">${escapeHTML(b)}</option>`).join('');

    if (brands.includes(currentVal)) {
      select.value = currentVal;
    }
  }

  function renderProductsTable() {
    const products = getProducts();
    populateBrandFilter(products);

    const search = (document.getElementById('productSearchInput')?.value || '').trim().toLowerCase();
    const catFilter = document.getElementById('productCategoryFilter')?.value || 'all';
    const brandFilter = document.getElementById('productBrandFilter')?.value || 'all';
    const statusFilter = document.getElementById('productStatusFilter')?.value || 'all';
    const sortFilter = document.getElementById('productSortFilter')?.value || 'default';

    // Mini stats
    const inStockCount = products.filter((p) => p.status === 'Sẵn hàng' && Number(p.stock) > 0).length;
    const lowStockCount = products.filter((p) => Number(p.stock) > 0 && Number(p.stock) <= 5).length;
    const outStockCount = products.filter((p) => p.status === 'Hết hàng' || Number(p.stock) <= 0).length;
    const saleCount = products.filter((p) => Number(p.oldPrice) > Number(p.price)).length;

    document.getElementById('prodCountAll').textContent = products.length;
    document.getElementById('prodCountInStock').textContent = inStockCount;
    document.getElementById('prodCountLowStock').textContent = lowStockCount;
    document.getElementById('prodCountOutStock').textContent = outStockCount;
    document.getElementById('prodCountSale').textContent = saleCount;

    let filtered = products.filter((prod) => {
      const matchSearch =
        !search ||
        (prod.name || '').toLowerCase().includes(search) ||
        (prod.id || '').toLowerCase().includes(search) ||
        (prod.brand || '').toLowerCase().includes(search);
      const matchCat = catFilter === 'all' || prod.category === catFilter;
      const matchBrand = brandFilter === 'all' || prod.brand === brandFilter;

      const stockNum = Number(prod.stock) || 0;
      let matchStatus = true;
      if (statusFilter === 'in-stock') {
        matchStatus = prod.status === 'Sẵn hàng' && stockNum > 0;
      } else if (statusFilter === 'low-stock') {
        matchStatus = stockNum > 0 && stockNum <= 5;
      } else if (statusFilter === 'out-of-stock') {
        matchStatus = prod.status === 'Hết hàng' || stockNum <= 0;
      }

      return matchSearch && matchCat && matchBrand && matchStatus;
    });

    if (sortFilter === 'price-asc') {
      filtered = [...filtered].sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortFilter === 'price-desc') {
      filtered = [...filtered].sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortFilter === 'stock-asc') {
      filtered = [...filtered].sort((a, b) => (Number(a.stock) || 0) - (Number(b.stock) || 0));
    } else if (sortFilter === 'name-asc') {
      filtered = [...filtered].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'vi'));
    }

    const tbody = document.getElementById('productsTableBody');
    const emptyState = document.getElementById('productsEmptyState');

    if (filtered.length === 0) {
      tbody.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    tbody.innerHTML = filtered
      .map((prod) => {
        const stockNum = Number(prod.stock) || 0;
        const stockClass = stockNum <= 0 ? 'stock-out' : stockNum <= 5 ? 'stock-low' : 'stock-ok';
        const effectiveStatus = stockNum <= 0 ? 'Hết hàng' : prod.status || 'Sẵn hàng';
        const statusClass =
          effectiveStatus === 'Sẵn hàng'
            ? 'status-published'
            : effectiveStatus === 'Sắp về'
              ? 'status-soon'
              : 'status-out';

        const hasDiscount = Number(prod.oldPrice) > Number(prod.price);
        const discountPct = hasDiscount
          ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
          : 0;

        const specLabel = prod.specBadge || (Array.isArray(prod.specs) ? prod.specs.slice(0, 2).join(' · ') : '—');
        const catName = prod.categoryName || CATEGORY_META[prod.category]?.name || 'Sản phẩm';

        return `
          <tr>
            <td>
              <div class="article-cell">
                <img
                  class="product-thumb"
                  src="${escapeHTML(prod.image || 'img/hero/Lamzu_Thorn_v2_2800px.webp')}"
                  alt="${escapeHTML(prod.name)}"
                  onerror="this.src='img/hero/Lamzu_Thorn_v2_2800px.webp'"
                >
                <div class="article-title-wrap">
                  <div class="article-title-text">${escapeHTML(prod.name)}</div>
                  <div class="product-meta-sub">
                    <span class="product-sku-code">${escapeHTML(prod.id)}</span>
                    <span>${escapeHTML(prod.brand || '')}</span>
                  </div>
                </div>
              </div>
            </td>
            <td><span class="category-badge">${escapeHTML(catName)}</span></td>
            <td>
              <div class="product-price-wrap">
                <span class="product-price-current">${formatCurrency(prod.price)}</span>
                ${
                  hasDiscount
                    ? `<div class="product-price-old-row">
                        <span class="product-price-old">${formatCurrency(prod.oldPrice)}</span>
                        <span class="product-discount-tag">-${discountPct}%</span>
                      </div>`
                    : ''
                }
              </div>
            </td>
            <td>
              <div class="stock-control">
                <button type="button" class="stock-step-btn" data-prod-action="stock-dec" data-id="${escapeHTML(prod.id)}" title="Giảm 1">
                  <i class="fa-solid fa-minus"></i>
                </button>
                <span class="stock-pill ${stockClass}" title="${stockNum <= 5 && stockNum > 0 ? 'Sắp hết hàng' : ''}">${stockNum}</span>
                <button type="button" class="stock-step-btn" data-prod-action="stock-inc" data-id="${escapeHTML(prod.id)}" title="Tăng 1">
                  <i class="fa-solid fa-plus"></i>
                </button>
              </div>
            </td>
            <td><span class="spec-mini-tag">${escapeHTML(specLabel)}</span></td>
            <td>
              <button
                type="button"
                class="status-badge ${statusClass} status-toggle-btn"
                data-prod-action="toggle-status"
                data-id="${escapeHTML(prod.id)}"
                title="Bấm để đổi trạng thái"
              >
                <i class="fa-solid fa-circle" style="font-size:7px;"></i> ${escapeHTML(effectiveStatus)}
              </button>
            </td>
            <td style="text-align: right;">
              <div class="action-btn-group">
                <a
                  href="product-detail.html?id=${encodeURIComponent(prod.id)}"
                  target="_blank"
                  class="btn-icon-action"
                  title="Xem trên Shop"
                >
                  <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
                <button type="button" class="btn-icon-action" data-prod-action="duplicate" data-id="${escapeHTML(prod.id)}" title="Nhân bản sản phẩm">
                  <i class="fa-regular fa-copy"></i>
                </button>
                <button type="button" class="btn-icon-action" data-prod-action="edit" data-id="${escapeHTML(prod.id)}" title="Chỉnh sửa">
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="btn-icon-action btn-delete" data-prod-action="delete" data-id="${escapeHTML(prod.id)}" title="Xóa sản phẩm">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function updateProductImagePreview() {
    const url = document.getElementById('prodImageInput').value.trim();
    const wrap = document.getElementById('prodImgPreviewWrap');
    const img = document.getElementById('prodImgPreview');
    if (url) {
      img.src = url;
      wrap.style.display = 'block';
    } else {
      wrap.style.display = 'none';
    }
  }

  function openProductModal(product) {
    const overlay = document.getElementById('productModalOverlay');
    const isEdit = Boolean(product);

    document.getElementById('productModalTitle').textContent = isEdit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới';
    document.getElementById('productEditIdInput').value = isEdit ? product.id : '';
    document.getElementById('prodNameInput').value = isEdit ? product.name || '' : '';
    document.getElementById('prodBrandInput').value = isEdit ? product.brand || '' : '';
    document.getElementById('prodCategoryInput').value = isEdit ? product.category || 'mouse' : 'mouse';
    document.getElementById('prodCodeInput').value = isEdit ? product.id || '' : '';
    document.getElementById('prodCodeInput').disabled = isEdit;
    document.getElementById('prodPriceInput').value = isEdit ? product.price || 0 : '';
    document.getElementById('prodOldPriceInput').value = isEdit && product.oldPrice ? product.oldPrice : '';
    document.getElementById('prodStockInput').value = isEdit ? Number(product.stock ?? 10) : 10;
    document.getElementById('prodStatusInput').value = isEdit ? product.status || 'Sẵn hàng' : 'Sẵn hàng';
    document.getElementById('prodWeightInput').value = isEdit && product.weight ? product.weight : '';
    document.getElementById('prodFormInput').value = isEdit ? product.form || 'sym' : 'sym';
    document.getElementById('prodConnectionInput').value = isEdit ? product.connection || 'wireless-8k' : 'wireless-8k';
    document.getElementById('prodBadgeTypeInput').value = isEdit ? product.badgeType || '' : '';
    document.getElementById('prodBadgeInput').value = isEdit ? product.badge || '' : '';
    document.getElementById('prodImageInput').value = isEdit
      ? product.image || ''
      : 'img/hero/Lamzu_Thorn_v2_2800px.webp';
    document.getElementById('prodImagePreset').value = '';
    document.getElementById('prodSubtitleInput').value = isEdit ? product.subtitle || '' : '';
    document.getElementById('prodSpecsInput').value =
      isEdit && Array.isArray(product.specs) ? product.specs.join(', ') : '';

    const detailLines =
      isEdit && Array.isArray(product.detailSpecs)
        ? product.detailSpecs.map((d) => `${d.label}: ${d.value}`).join('\n')
        : '';
    document.getElementById('prodDetailSpecsInput').value = detailLines;

    updateProductImagePreview();
    overlay.classList.add('open');
  }

  function closeProductModal() {
    document.getElementById('productModalOverlay').classList.remove('open');
  }

  function parseDetailSpecs(text) {
    return text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx === -1) return { label: 'Thông số', value: line };
        return {
          label: line.slice(0, idx).trim(),
          value: line.slice(idx + 1).trim()
        };
      });
  }

  function handleProductFormSubmit(e) {
    e.preventDefault();

    const editId = document.getElementById('productEditIdInput').value.trim();
    const name = document.getElementById('prodNameInput').value.trim();
    const brand = document.getElementById('prodBrandInput').value.trim();
    const subtitle = document.getElementById('prodSubtitleInput').value.trim();
    const price = Number(document.getElementById('prodPriceInput').value);
    const oldPriceRaw = document.getElementById('prodOldPriceInput').value.trim();
    const oldPrice = oldPriceRaw ? Number(oldPriceRaw) : null;
    const stock = Math.max(0, parseInt(document.getElementById('prodStockInput').value, 10) || 0);

    if (!name || !brand || !subtitle || Number.isNaN(price) || price < 0) {
      showToast('Vui lòng nhập đầy đủ tên, hãng, giá bán và mô tả ngắn!');
      return;
    }

    const category = document.getElementById('prodCategoryInput').value;
    const catMeta = CATEGORY_META[category] || CATEGORY_META.mouse;
    const weightVal = Number(document.getElementById('prodWeightInput').value) || null;
    const connection = document.getElementById('prodConnectionInput').value;
    const image =
      document.getElementById('prodImageInput').value.trim() || 'img/hero/Lamzu_Thorn_v2_2800px.webp';
    const specs = document
      .getElementById('prodSpecsInput')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const detailSpecs = parseDetailSpecs(document.getElementById('prodDetailSpecsInput').value);
    const badgeType = document.getElementById('prodBadgeTypeInput').value || null;
    const badge = document.getElementById('prodBadgeInput').value.trim() || null;

    let status = document.getElementById('prodStatusInput').value;
    if (stock === 0 && status === 'Sẵn hàng') {
      status = 'Hết hàng';
    }

    const connBadge = connection === 'wireless-8k' ? '8K' : connection === 'wireless-4k' ? '4K' : '';
    const specBadge = [weightVal ? `${weightVal}g` : '', connBadge].filter(Boolean).join(' · ') || specs[0] || '';

    const products = getProducts();

    if (editId) {
      const idx = products.findIndex((p) => p.id === editId);
      if (idx !== -1) {
        products[idx] = {
          ...products[idx],
          category,
          categoryName: catMeta.name,
          categoryUrl: catMeta.url,
          name,
          brand,
          subtitle,
          weight: weightVal,
          weightGroup: weightVal && weightVal <= 45 ? 'ultra' : 'light',
          form: document.getElementById('prodFormInput').value,
          connection,
          price,
          oldPrice,
          stock,
          status,
          badge,
          badgeType,
          specBadge,
          specs,
          image,
          detailSpecs
        };
        saveProducts(products);
        showToast('Đã cập nhật sản phẩm thành công!');
      }
    } else {
      const customCode = document.getElementById('prodCodeInput').value.trim();
      const newId = customCode || `${category}-${Date.now().toString().slice(-5)}`;
      if (products.some((p) => p.id === newId)) {
        showToast(`Mã sản phẩm "${newId}" đã tồn tại!`);
        return;
      }

      products.unshift({
        id: newId,
        category,
        categoryName: catMeta.name,
        categoryUrl: catMeta.url,
        name,
        brand,
        subtitle,
        weight: weightVal,
        weightGroup: weightVal && weightVal <= 45 ? 'ultra' : 'light',
        form: document.getElementById('prodFormInput').value,
        grips: ['claw'],
        connection,
        price,
        oldPrice,
        rating: '5.0',
        reviewCount: 0,
        isNew: badgeType === 'new',
        badge,
        badgeType,
        specBadge,
        specs,
        stock,
        status,
        image,
        colors: [{ label: 'Mặc định', hex: '#111827', img: image }],
        gallery: [image],
        highlights: [subtitle],
        tagline: name,
        taglineDesc: subtitle,
        detailSpecs,
        keyMetrics: [],
        relatedIds: []
      });
      saveProducts(products);
      showToast('Đã thêm sản phẩm mới thành công!');
    }

    closeProductModal();
    renderProductsTable();
  }

  function handleProductTableAction(e) {
    const btn = e.target.closest('button[data-prod-action]');
    if (!btn) return;

    const action = btn.dataset.prodAction;
    const id = btn.dataset.id;
    const products = getProducts();
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) return;

    const target = products[idx];

    if (action === 'edit') {
      openProductModal(target);
      return;
    }

    if (action === 'stock-inc' || action === 'stock-dec') {
      const current = Number(target.stock) || 0;
      const nextStock = action === 'stock-inc' ? current + 1 : Math.max(0, current - 1);
      target.stock = nextStock;
      if (nextStock === 0) {
        target.status = 'Hết hàng';
      } else if (target.status === 'Hết hàng') {
        target.status = 'Sẵn hàng';
      }
      saveProducts(products);
      renderProductsTable();
      showToast(`Tồn kho "${target.name}": ${nextStock}`);
      return;
    }

    if (action === 'toggle-status') {
      if (target.status === 'Sẵn hàng') {
        target.status = 'Hết hàng';
      } else {
        target.status = 'Sẵn hàng';
        if ((Number(target.stock) || 0) <= 0) target.stock = 5;
      }
      saveProducts(products);
      renderProductsTable();
      showToast(`Đã chuyển "${target.name}" sang ${target.status}.`);
      return;
    }

    if (action === 'duplicate') {
      const copy = JSON.parse(JSON.stringify(target));
      copy.id = `${target.category || 'prod'}-${Date.now().toString().slice(-5)}`;
      copy.name = `${target.name} (Bản sao)`;
      products.unshift(copy);
      saveProducts(products);
      renderProductsTable();
      showToast(`Đã nhân bản "${target.name}".`);
      return;
    }

    if (action === 'delete') {
      if (!confirm(`Bạn có chắc muốn xóa sản phẩm "${target.name}"?`)) return;
      const updated = products.filter((p) => p.id !== id);
      saveProducts(updated);
      renderProductsTable();
      showToast('Đã xóa sản phẩm.');
    }
  }

  // ===================== QUẢN LÝ BÀI VIẾT =====================
  function renderArticlesTable() {
    const articles = getArticles();
    const search = (document.getElementById('articleSearchInput')?.value || '').trim().toLowerCase();
    const catFilter = document.getElementById('articleCategoryFilter')?.value || 'all';
    const statusFilter = document.getElementById('articleStatusFilter')?.value || 'all';

    // Cập nhật mini stats
    document.getElementById('artCountAll').textContent = articles.length;
    document.getElementById('artCountPublished').textContent = articles.filter((a) => a.status === 'published').length;
    document.getElementById('artCountDraft').textContent = articles.filter((a) => a.status === 'draft').length;
    document.getElementById('artCountFeatured').textContent = articles.filter((a) => a.featured).length;

    const filtered = articles.filter((art) => {
      const matchSearch =
        !search ||
        art.title.toLowerCase().includes(search) ||
        (art.excerpt || '').toLowerCase().includes(search);
      const matchCat = catFilter === 'all' || art.category === catFilter;
      const matchStatus = statusFilter === 'all' || art.status === statusFilter;
      return matchSearch && matchCat && matchStatus;
    });

    const tbody = document.getElementById('articlesTableBody');
    const emptyState = document.getElementById('articlesEmptyState');

    if (filtered.length === 0) {
      tbody.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    tbody.innerHTML = filtered
      .map((art) => {
        const statusClass = art.status === 'published' ? 'status-published' : 'status-draft';
        const statusLabel = art.status === 'published' ? 'Đã xuất bản' : 'Bản nháp';
        const featuredIcon = art.featured ? '<i class="fa-solid fa-star featured-star" title="Bài nổi bật"></i>' : '';

        return `
          <tr>
            <td>
              <div class="article-cell">
                <img
                  class="article-thumb"
                  src="${escapeHTML(art.image || 'img/Articles/lot-chuot-gaming.webp')}"
                  alt="${escapeHTML(art.title)}"
                  onerror="this.src='img/Articles/lot-chuot-gaming.webp'"
                >
                <div class="article-title-wrap">
                  <div class="article-title-text">${escapeHTML(art.title)}${featuredIcon}</div>
                  <div class="article-excerpt-text">${escapeHTML(art.excerpt)}</div>
                </div>
              </div>
            </td>
            <td><span class="category-badge">${escapeHTML(art.category)}</span></td>
            <td>
              <div>${escapeHTML(art.date)}</div>
              <small style="color:#94a3b8;">${escapeHTML(art.readTime)}</small>
            </td>
            <td>${(Number(art.views) || 0).toLocaleString('vi-VN')}</td>
            <td>
              <span class="status-badge ${statusClass}">
                <i class="fa-solid fa-circle" style="font-size:7px;"></i> ${statusLabel}
              </span>
            </td>
            <td style="text-align: right;">
              <div class="action-btn-group">
                <button type="button" class="btn-icon-action btn-star ${art.featured ? 'is-featured' : ''}" data-action="feature" data-id="${art.id}" title="${art.featured ? 'Bỏ nổi bật' : 'Đánh dấu nổi bật'}">
                  <i class="fa-solid fa-star"></i>
                </button>
                <button type="button" class="btn-icon-action" data-action="edit" data-id="${art.id}" title="Chỉnh sửa">
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="btn-icon-action btn-delete" data-action="delete" data-id="${art.id}" title="Xóa bài viết">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function openArticleModal(article) {
    const overlay = document.getElementById('articleModalOverlay');
    const isEdit = Boolean(article);

    document.getElementById('articleModalTitle').textContent = isEdit ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới';
    document.getElementById('articleIdInput').value = isEdit ? article.id : '';
    document.getElementById('articleTitleInput').value = isEdit ? article.title : '';
    document.getElementById('articleCategoryInput').value = isEdit ? article.category : 'Đánh giá';
    document.getElementById('articleStatusInput').value = isEdit ? article.status : 'published';
    document.getElementById('articleReadTimeInput').value = isEdit ? article.readTime : '5 phút đọc';
    document.getElementById('articleDateInput').value = isEdit ? article.date : formatTodayVi();
    document.getElementById('articleImageInput').value = isEdit ? article.image : 'img/Articles/lot-chuot-gaming.webp';
    document.getElementById('articleImagePreset').value = '';
    document.getElementById('articleExcerptInput').value = isEdit ? article.excerpt : '';
    document.getElementById('articleContentInput').value = isEdit ? (article.content || '') : '';
    document.getElementById('articleFeaturedInput').checked = isEdit ? Boolean(article.featured) : false;

    updateImagePreview();
    overlay.classList.add('open');
  }

  function closeArticleModal() {
    document.getElementById('articleModalOverlay').classList.remove('open');
  }

  function updateImagePreview() {
    const url = document.getElementById('articleImageInput').value.trim();
    const wrap = document.getElementById('articleImgPreviewWrap');
    const img = document.getElementById('articleImgPreview');
    if (url) {
      img.src = url;
      wrap.style.display = 'block';
    } else {
      wrap.style.display = 'none';
    }
  }

  function handleArticleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('articleIdInput').value.trim();
    const title = document.getElementById('articleTitleInput').value.trim();
    const excerpt = document.getElementById('articleExcerptInput').value.trim();

    if (!title || !excerpt) {
      showToast('Vui lòng nhập đầy đủ tiêu đề và tóm tắt bài viết!');
      return;
    }

    const articles = getArticles();
    const payload = {
      title,
      category: document.getElementById('articleCategoryInput').value,
      status: document.getElementById('articleStatusInput').value,
      readTime: document.getElementById('articleReadTimeInput').value.trim() || '5 phút đọc',
      date: document.getElementById('articleDateInput').value.trim() || formatTodayVi(),
      image: document.getElementById('articleImageInput').value.trim() || 'img/Articles/lot-chuot-gaming.webp',
      excerpt,
      content: document.getElementById('articleContentInput').value.trim(),
      featured: document.getElementById('articleFeaturedInput').checked
    };

    if (id) {
      const idx = articles.findIndex((a) => a.id === id);
      if (idx !== -1) {
        articles[idx] = { ...articles[idx], ...payload };
        showToast('Đã cập nhật bài viết thành công!');
      }
    } else {
      articles.unshift({
        id: 'art-' + Date.now(),
        views: 0,
        ...payload
      });
      showToast('Đã thêm bài viết mới thành công!');
    }

    saveArticles(articles);
    closeArticleModal();
    renderArticlesTable();
    renderOverview();
  }

  function handleTableAction(e) {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;
    const articles = getArticles();
    const target = articles.find((a) => a.id === id);
    if (!target) return;

    if (action === 'edit') {
      openArticleModal(target);
    } else if (action === 'feature') {
      target.featured = !target.featured;
      saveArticles(articles);
      renderArticlesTable();
      showToast(target.featured ? 'Đã đánh dấu bài viết nổi bật!' : 'Đã bỏ đánh dấu bài viết nổi bật.');
    } else if (action === 'delete') {
      if (!confirm(`Bạn có chắc muốn xóa bài viết "${target.title}"?`)) return;
      const updated = articles.filter((a) => a.id !== id);
      saveArticles(updated);
      renderArticlesTable();
      renderOverview();
      showToast('Đã xóa bài viết.');
    }
  }

  // ===================== QUẢN LÝ NGƯỜI DÙNG =====================
  function getUsersList() {
    const rawUsers =
      window.PCX_AUTH && typeof window.PCX_AUTH.getUsers === 'function'
        ? window.PCX_AUTH.getUsers()
        : loadJSON(STORAGE_KEYS.USERS, []);
    return rawUsers.map((u) => ({
      ...u,
      status: u.status === 'locked' ? 'locked' : 'active'
    }));
  }

  function saveUsersList(users) {
    if (window.PCX_AUTH && typeof window.PCX_AUTH.saveUsers === 'function') {
      window.PCX_AUTH.saveUsers(users);
    } else {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
  }

  function getUserInitials(name) {
    const parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getUserOrderStats(user, orders) {
    const userEmail = String(user.email || '').trim().toLowerCase();
    const userPhone = String(user.phone || '').trim();
    const matchedOrders = orders.filter((ord) => {
      if (user.id && ord.userId && ord.userId === user.id) return true;
      const ordEmail = String(ord.customer?.email || '').trim().toLowerCase();
      const ordPhone = String(ord.customer?.phone || '').trim();
      if (userEmail && ordEmail && ordEmail === userEmail) return true;
      if (!ordEmail && userPhone && ordPhone && ordPhone === userPhone) return true;
      return false;
    });
    const totalSpent = matchedOrders.reduce((sum, ord) => sum + (Number(ord.total) || 0), 0);
    return {
      count: matchedOrders.length,
      totalSpent,
      orders: matchedOrders
    };
  }

  function countActiveAdmins(users) {
    return users.filter((u) => u.role === 'admin' && u.status !== 'locked').length;
  }

  function renderUsersTable() {
    const users = getUsersList();
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const currentUser = window.PCX_AUTH ? window.PCX_AUTH.getCurrentUser() : null;

    const search = (document.getElementById('userSearchInput').value || '').trim().toLowerCase();
    const roleFilter = document.getElementById('userRoleFilter').value;
    const statusFilter = document.getElementById('userStatusFilter').value;
    const sortBy = document.getElementById('userSortFilter').value;

    document.getElementById('userCountAll').textContent = users.length;
    document.getElementById('userCountCustomer').textContent = users.filter((u) => u.role !== 'admin').length;
    document.getElementById('userCountAdmin').textContent = users.filter((u) => u.role === 'admin').length;
    document.getElementById('userCountActive').textContent = users.filter((u) => u.status !== 'locked').length;
    document.getElementById('userCountLocked').textContent = users.filter((u) => u.status === 'locked').length;

    const enriched = users.map((u) => ({
      user: u,
      stats: getUserOrderStats(u, orders)
    }));

    const filtered = enriched.filter(({ user }) => {
      const matchSearch =
        !search ||
        (user.name || '').toLowerCase().includes(search) ||
        (user.email || '').toLowerCase().includes(search) ||
        (user.phone || '').toLowerCase().includes(search);
      const matchRole = roleFilter === 'all' || user.role === roleFilter;
      const matchStatus = statusFilter === 'all' || user.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });

    if (sortBy === 'spent-desc') {
      filtered.sort((a, b) => b.stats.totalSpent - a.stats.totalSpent);
    } else if (sortBy === 'orders-desc') {
      filtered.sort((a, b) => b.stats.count - a.stats.count);
    } else if (sortBy === 'name-asc') {
      filtered.sort((a, b) => (a.user.name || '').localeCompare(b.user.name || '', 'vi'));
    } else {
      filtered.sort((a, b) => String(b.user.createdAt || '').localeCompare(String(a.user.createdAt || '')));
    }

    const tbody = document.getElementById('usersTableBody');
    const emptyState = document.getElementById('usersEmptyState');

    if (filtered.length === 0) {
      tbody.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    tbody.innerHTML = filtered
      .map(({ user, stats }) => {
        const isSelf = currentUser && currentUser.id === user.id;
        const isAdmin = user.role === 'admin';
        const isLocked = user.status === 'locked';

        const avatarClass = isLocked ? 'is-locked' : isAdmin ? 'is-admin' : '';
        const roleBadge = isAdmin
          ? '<span class="role-badge role-admin"><i class="fa-solid fa-user-shield"></i> Quản trị viên</span>'
          : '<span class="role-badge role-user"><i class="fa-solid fa-user"></i> Khách hàng</span>';

        const statusClass = isLocked ? 'status-locked' : 'status-published';
        const statusLabel = isLocked ? 'Đã khóa' : 'Hoạt động';

        return `
          <tr>
            <td>
              <div class="user-cell">
                <div class="user-avatar-badge ${avatarClass}">${escapeHTML(getUserInitials(user.name))}</div>
                <div class="user-info-wrap">
                  <div class="user-name-text">
                    <span>${escapeHTML(user.name)}</span>
                    ${isSelf ? '<span class="user-self-tag">Bạn</span>' : ''}
                  </div>
                  <div class="user-sub-text">${escapeHTML(user.email)}${user.phone ? ' • ' + escapeHTML(user.phone) : ''}</div>
                </div>
              </div>
            </td>
            <td>${roleBadge}</td>
            <td>
              <div class="user-spend-amount">${formatCurrency(stats.totalSpent)}</div>
              <div class="user-orders-count">${stats.count} đơn hàng</div>
            </td>
            <td>${escapeHTML(user.createdAt || '--')}</td>
            <td>
              <button type="button" class="status-badge status-toggle-btn ${statusClass}" data-action="toggle-lock" data-id="${escapeHTML(user.id)}" ${isSelf ? 'disabled title="Không thể tự khóa tài khoản đang đăng nhập"' : 'title="Nhấn để đổi trạng thái khóa/mở"'}>
                <i class="fa-solid ${isLocked ? 'fa-lock' : 'fa-circle'}" style="font-size:${isLocked ? '10px' : '7px'};"></i> ${statusLabel}
              </button>
            </td>
            <td style="text-align: right;">
              <div class="action-btn-group">
                <button type="button" class="btn-icon-action" data-action="view" data-id="${escapeHTML(user.id)}" title="Xem chi tiết & lịch sử đơn hàng">
                  <i class="fa-solid fa-eye"></i>
                </button>
                <button type="button" class="btn-icon-action" data-action="edit" data-id="${escapeHTML(user.id)}" title="Chỉnh sửa thông tin">
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="btn-icon-action" data-action="reset-password" data-id="${escapeHTML(user.id)}" title="Đặt lại mật khẩu">
                  <i class="fa-solid fa-key"></i>
                </button>
                <button type="button" class="btn-icon-action btn-lock ${isLocked ? 'is-locked' : ''}" data-action="toggle-lock" data-id="${escapeHTML(user.id)}" ${isSelf ? 'disabled' : ''} title="${isSelf ? 'Không thể tự khóa' : isLocked ? 'Mở khóa tài khoản' : 'Khóa tài khoản'}">
                  <i class="fa-solid ${isLocked ? 'fa-lock-open' : 'fa-lock'}"></i>
                </button>
                <button type="button" class="btn-icon-action btn-delete" data-action="delete" data-id="${escapeHTML(user.id)}" ${isSelf ? 'disabled' : ''} title="${isSelf ? 'Không thể tự xóa tài khoản đang đăng nhập' : 'Xóa tài khoản'}">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function openUserModal(user) {
    const overlay = document.getElementById('userModalOverlay');
    const isEdit = Boolean(user);

    document.getElementById('userModalTitle').textContent = isEdit ? 'Chỉnh sửa tài khoản' : 'Thêm tài khoản mới';
    document.getElementById('userEditIdInput').value = isEdit ? user.id : '';
    document.getElementById('userNameInput').value = isEdit ? user.name : '';
    document.getElementById('userPhoneInput').value = isEdit ? (user.phone || '') : '';
    document.getElementById('userEmailInput').value = isEdit ? user.email : '';
    document.getElementById('userRoleInput').value = isEdit ? user.role : 'user';
    document.getElementById('userStatusInput').value = isEdit ? (user.status || 'active') : 'active';
    document.getElementById('userNoteInput').value = isEdit ? (user.note || '') : '';

    const pwdInput = document.getElementById('userPasswordInput');
    const pwdReq = document.getElementById('userPasswordReq');
    const pwdHint = document.getElementById('userPasswordHint');
    pwdInput.value = '';
    if (isEdit) {
      pwdInput.required = false;
      pwdReq.style.display = 'none';
      pwdHint.style.display = 'block';
    } else {
      pwdInput.required = true;
      pwdReq.style.display = 'inline';
      pwdHint.style.display = 'none';
    }

    overlay.classList.add('open');
  }

  function closeUserModal() {
    document.getElementById('userModalOverlay').classList.remove('open');
  }

  function handleUserFormSubmit(e) {
    e.preventDefault();

    const editId = document.getElementById('userEditIdInput').value;
    const name = document.getElementById('userNameInput').value.trim();
    const phone = document.getElementById('userPhoneInput').value.trim();
    const email = document.getElementById('userEmailInput').value.trim().toLowerCase();
    const password = document.getElementById('userPasswordInput').value;
    const role = document.getElementById('userRoleInput').value;
    const status = document.getElementById('userStatusInput').value;
    const note = document.getElementById('userNoteInput').value.trim();

    if (!name || !email) {
      showToast('Vui lòng nhập đầy đủ họ tên và email!');
      return;
    }

    const users = getUsersList();
    const duplicate = users.some((u) => u.email.toLowerCase() === email && u.id !== editId);
    if (duplicate) {
      showToast('Email này đã tồn tại trong hệ thống!');
      return;
    }

    if (!editId && password.length < 6) {
      showToast('Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }

    if (editId && password && password.length < 6) {
      showToast('Mật khẩu mới phải có ít nhất 6 ký tự!');
      return;
    }

    const currentUser = window.PCX_AUTH ? window.PCX_AUTH.getCurrentUser() : null;

    if (editId) {
      const idx = users.findIndex((u) => u.id === editId);
      if (idx === -1) return;

      const target = users[idx];
      const isSelf = currentUser && currentUser.id === target.id;
      if (isSelf && (role !== 'admin' || status === 'locked')) {
        showToast('Không thể tự hạ quyền hoặc tự khóa tài khoản đang đăng nhập!');
        return;
      }

      if (target.role === 'admin' && target.status !== 'locked' && (role !== 'admin' || status === 'locked')) {
        if (countActiveAdmins(users) <= 1) {
          showToast('Hệ thống cần ít nhất 1 Quản trị viên đang hoạt động!');
          return;
        }
      }

      const updatedUser = {
        ...target,
        name,
        phone,
        email,
        role,
        status,
        note,
        password: password ? password : target.password
      };
      users[idx] = updatedUser;
      saveUsersList(users);

      if (isSelf && window.PCX_AUTH) {
        window.PCX_AUTH.setCurrentUser(updatedUser);
        document.getElementById('adminDisplayName').textContent = updatedUser.name;
        document.getElementById('adminGreetingName').textContent = updatedUser.name;
      }

      showToast('Đã cập nhật thông tin tài khoản!');
    } else {
      const newUser = {
        id: 'usr-' + Date.now(),
        name,
        email,
        phone,
        password,
        role,
        status,
        note,
        createdAt: new Date().toISOString().split('T')[0]
      };
      users.unshift(newUser);
      saveUsersList(users);
      showToast('Đã thêm tài khoản mới thành công!');
    }

    closeUserModal();
    renderUsersTable();
    renderOverview();
  }

  function openUserDetailModal(user) {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const stats = getUserOrderStats(user, orders);
    const isAdmin = user.role === 'admin';
    const isLocked = user.status === 'locked';

    const ordersHtml =
      stats.orders.length === 0
        ? '<p style="color:#94a3b8;font-size:13px;">Tài khoản này chưa có đơn hàng nào.</p>'
        : stats.orders
            .map(
              (ord) => `
          <div class="user-order-item">
            <div>
              <strong>#${escapeHTML(ord.id)}</strong>
              <small>${escapeHTML(ord.date || '--')} • ${escapeHTML(ord.paymentMethod || 'COD')}</small>
            </div>
            <div class="user-order-total">
              ${formatCurrency(ord.total)}
              <small style="color:#93c5fd;">${escapeHTML(ord.status || 'Đã xác nhận')}</small>
            </div>
          </div>
        `
            )
            .join('');

    document.getElementById('userDetailBody').innerHTML = `
      <div class="user-detail-header">
        <div class="user-avatar-badge user-detail-avatar ${isLocked ? 'is-locked' : isAdmin ? 'is-admin' : ''}">
          ${escapeHTML(getUserInitials(user.name))}
        </div>
        <div class="user-detail-meta">
          <h4>${escapeHTML(user.name)}</h4>
          <div style="font-size:13px;color:#94a3b8;">${escapeHTML(user.email)}</div>
          <div class="user-detail-badges">
            <span class="role-badge ${isAdmin ? 'role-admin' : 'role-user'}">
              ${isAdmin ? 'Quản trị viên' : 'Khách hàng'}
            </span>
            <span class="status-badge ${isLocked ? 'status-locked' : 'status-published'}">
              ${isLocked ? 'Đã khóa' : 'Đang hoạt động'}
            </span>
          </div>
        </div>
      </div>

      <div class="user-detail-grid">
        <div class="user-detail-box">
          <span>Số điện thoại</span>
          <strong>${escapeHTML(user.phone || 'Chưa cập nhật')}</strong>
        </div>
        <div class="user-detail-box">
          <span>Ngày tham gia</span>
          <strong>${escapeHTML(user.createdAt || '--')}</strong>
        </div>
        <div class="user-detail-box">
          <span>Tổng đơn hàng</span>
          <strong>${stats.count} đơn</strong>
        </div>
        <div class="user-detail-box">
          <span>Tổng chi tiêu</span>
          <strong style="color:#34d399;">${formatCurrency(stats.totalSpent)}</strong>
        </div>
      </div>

      ${
        user.note
          ? `<div class="user-detail-box" style="margin-bottom:16px;">
              <span>Ghi chú nội bộ</span>
              <strong>${escapeHTML(user.note)}</strong>
            </div>`
          : ''
      }

      <div class="user-orders-title">
        <i class="fa-solid fa-receipt" style="margin-right:6px;color:#60a5fa;"></i>Lịch sử đơn hàng (${stats.count})
      </div>
      <div class="user-orders-list">${ordersHtml}</div>
    `;

    document.getElementById('userDetailModalOverlay').classList.add('open');
  }

  function closeUserDetailModal() {
    document.getElementById('userDetailModalOverlay').classList.remove('open');
  }

  function openUserPasswordModal(user) {
    document.getElementById('resetPwdUserIdInput').value = user.id;
    document.getElementById('resetPwdUserName').textContent = `${user.name} (${user.email})`;
    document.getElementById('resetPwdNewInput').value = '';
    document.getElementById('resetPwdConfirmInput').value = '';
    document.getElementById('userPasswordModalOverlay').classList.add('open');
  }

  function closeUserPasswordModal() {
    document.getElementById('userPasswordModalOverlay').classList.remove('open');
  }

  function handleUserPasswordSubmit(e) {
    e.preventDefault();
    const userId = document.getElementById('resetPwdUserIdInput').value;
    const newPwd = document.getElementById('resetPwdNewInput').value;
    const confirmPwd = document.getElementById('resetPwdConfirmInput').value;

    if (newPwd.length < 6) {
      showToast('Mật khẩu mới phải có ít nhất 6 ký tự!');
      return;
    }
    if (newPwd !== confirmPwd) {
      showToast('Mật khẩu xác nhận không khớp!');
      return;
    }

    const users = getUsersList();
    const idx = users.findIndex((u) => u.id === userId);
    if (idx === -1) return;

    users[idx] = { ...users[idx], password: newPwd };
    saveUsersList(users);
    closeUserPasswordModal();
    showToast(`Đã đặt lại mật khẩu cho ${users[idx].name}!`);
  }

  function handleUsersTableAction(e) {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;
    const users = getUsersList();
    const targetIdx = users.findIndex((u) => u.id === id);
    if (targetIdx === -1) return;

    const target = users[targetIdx];
    const currentUser = window.PCX_AUTH ? window.PCX_AUTH.getCurrentUser() : null;
    const isSelf = currentUser && currentUser.id === target.id;

    if (action === 'view') {
      openUserDetailModal(target);
      return;
    }

    if (action === 'edit') {
      openUserModal(target);
      return;
    }

    if (action === 'reset-password') {
      openUserPasswordModal(target);
      return;
    }

    if (action === 'toggle-lock') {
      if (isSelf) {
        showToast('Không thể tự khóa tài khoản đang đăng nhập!');
        return;
      }
      const nextStatus = target.status === 'locked' ? 'active' : 'locked';
      if (target.role === 'admin' && nextStatus === 'locked' && countActiveAdmins(users) <= 1) {
        showToast('Không thể khóa Quản trị viên hoạt động cuối cùng!');
        return;
      }
      users[targetIdx] = { ...target, status: nextStatus };
      saveUsersList(users);
      renderUsersTable();
      showToast(nextStatus === 'locked' ? `Đã khóa tài khoản ${target.name}!` : `Đã mở khóa tài khoản ${target.name}!`);
      return;
    }

    if (action === 'delete') {
      if (isSelf) {
        showToast('Không thể tự xóa tài khoản đang đăng nhập!');
        return;
      }
      if (target.role === 'admin' && target.status !== 'locked' && countActiveAdmins(users) <= 1) {
        showToast('Không thể xóa Quản trị viên cuối cùng của hệ thống!');
        return;
      }
      if (!confirm(`Bạn có chắc chắn muốn xóa tài khoản "${target.name}" (${target.email})?`)) return;
      const updated = users.filter((u) => u.id !== id);
      saveUsersList(updated);
      renderUsersTable();
      renderOverview();
      showToast('Đã xóa tài khoản khỏi hệ thống!');
    }
  }

  // ===================== QUẢN LÝ ĐƠN HÀNG =====================
  const ORDER_STATUS_FLOW = {
    'Chờ xác nhận': {
      badgeClass: 'status-ord-pending',
      nextStatus: 'Đã xác nhận',
      nextLabel: 'Duyệt đơn',
      nextIcon: 'fa-check'
    },
    'Đã xác nhận': {
      badgeClass: 'status-ord-confirmed',
      nextStatus: 'Đang đóng gói',
      nextLabel: 'Đóng gói',
      nextIcon: 'fa-box'
    },
    'Đang đóng gói': {
      badgeClass: 'status-ord-packing',
      nextStatus: 'Đang giao hàng',
      nextLabel: 'Giao hàng',
      nextIcon: 'fa-truck-fast'
    },
    'Đang giao hàng': {
      badgeClass: 'status-ord-shipping',
      nextStatus: 'Hoàn thành',
      nextLabel: 'Hoàn tất',
      nextIcon: 'fa-circle-check'
    },
    'Hoàn thành': {
      badgeClass: 'status-ord-completed',
      nextStatus: null
    },
    'Giao thất bại': {
      badgeClass: 'status-ord-failed',
      nextStatus: null
    },
    'Đã hủy': {
      badgeClass: 'status-ord-cancelled',
      nextStatus: null
    }
  };

  let activeOrderQuickFilter = 'all';

  function saveOrdersList(orders) {
    saveJSON(STORAGE_KEYS.ORDERS, orders);
    updateOrdersSidebarBadge();
  }

  function formatCurrentDateTime() {
    const now = new Date();
    return `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  function generateTrackingCode(orderId) {
    const clean = String(orderId || '').replace(/[^A-Z0-9]/gi, '').slice(-4) || Math.floor(1000 + Math.random() * 9000);
    const rand = Math.floor(10 + Math.random() * 89);
    return `GHN-PCX${clean}${rand}`;
  }

  function adjustStockForOrder(order, direction) {
    const products = getProducts();
    if (!products.length || !Array.isArray(order.items)) return;

    let changed = false;
    order.items.forEach((item) => {
      const prod = products.find((p) => p.id === item.id || p.name === item.name);
      if (prod && typeof prod.stock === 'number') {
        const qty = Number(item.quantity) || 1;
        prod.stock = direction === 'restore'
          ? prod.stock + qty
          : Math.max(0, prod.stock - qty);
        prod.status = prod.stock > 0 ? 'Sẵn hàng' : 'Hết hàng';
        changed = true;
      }
    });

    if (changed) {
      saveProducts(products);
    }
  }

  function updateOrderRecord(orderId, { newStatus, trackingCode, internalNote, historyNote }) {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;

    const order = orders[idx];
    const prevStatus = order.status || 'Chờ xác nhận';
    const nextStatus = newStatus || prevStatus;
    const wasCancelled = prevStatus === 'Đã hủy' || prevStatus === 'Giao thất bại';
    const willCancel = nextStatus === 'Đã hủy' || nextStatus === 'Giao thất bại';

    if (!wasCancelled && willCancel) {
      adjustStockForOrder(order, 'restore');
    } else if (wasCancelled && !willCancel) {
      adjustStockForOrder(order, 'deduct');
    }

    if (trackingCode !== undefined) {
      order.trackingCode = trackingCode.trim();
    }
    if (nextStatus === 'Đang giao hàng' && !order.trackingCode) {
      order.trackingCode = generateTrackingCode(order.id);
    }
    if (internalNote !== undefined) {
      order.internalNote = internalNote.trim();
    }

    if (!Array.isArray(order.statusHistory)) {
      order.statusHistory = [
        {
          status: prevStatus,
          time: order.date || formatCurrentDateTime(),
          note: 'Trạng thái ban đầu'
        }
      ];
    }

    if (nextStatus !== prevStatus || historyNote) {
      order.status = nextStatus;
      order.statusHistory.push({
        status: nextStatus,
        time: formatCurrentDateTime(),
        note: historyNote || `Quản trị viên cập nhật trạng thái sang "${nextStatus}"`
      });
    }

    saveOrdersList(orders);
    renderOrdersTable();
    renderOverview();
    return order;
  }

  function getOrderPaymentKey(paymentMethod) {
    const text = String(paymentMethod || '').toLowerCase();
    if (text.includes('qr') || text.includes('chuyển khoản')) return 'qr';
    if (text.includes('atm') || text.includes('visa') || text.includes('thẻ')) return 'card';
    return 'cod';
  }

  function renderOrdersTable() {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const search = (document.getElementById('orderSearchInput')?.value || '').trim().toLowerCase();
    const statusFilter = document.getElementById('orderStatusFilter')?.value || 'all';
    const paymentFilter = document.getElementById('orderPaymentFilter')?.value || 'all';
    const sortBy = document.getElementById('orderSortFilter')?.value || 'newest';

    // Cập nhật mini stats
    const pendingCount = orders.filter((o) => !o.status || o.status === 'Chờ xác nhận').length;
    const processingCount = orders.filter((o) =>
      o.status === 'Đã xác nhận' || o.status === 'Đang đóng gói' || o.status === 'Đang giao hàng'
    ).length;
    const completedCount = orders.filter((o) => o.status === 'Hoàn thành').length;
    const cancelledCount = orders.filter((o) => o.status === 'Đã hủy' || o.status === 'Giao thất bại').length;

    document.getElementById('orderCountAll').textContent = orders.length;
    document.getElementById('orderCountPending').textContent = pendingCount;
    document.getElementById('orderCountShipping').textContent = processingCount;
    document.getElementById('orderCountCompleted').textContent = completedCount;
    document.getElementById('orderCountCancelled').textContent = cancelledCount;
    updateOrdersSidebarBadge();

    // Lọc đơn hàng
    const effectiveStatus = statusFilter !== 'all' ? statusFilter : activeOrderQuickFilter;
    const filtered = orders.filter((ord) => {
      const cust = ord.customer || {};
      const matchSearch =
        !search ||
        (ord.id || '').toLowerCase().includes(search) ||
        (cust.name || '').toLowerCase().includes(search) ||
        (cust.phone || '').toLowerCase().includes(search) ||
        (ord.trackingCode || '').toLowerCase().includes(search);

      const st = ord.status || 'Chờ xác nhận';
      let matchStatus = true;
      if (effectiveStatus === 'processing') {
        matchStatus = st === 'Đã xác nhận' || st === 'Đang đóng gói' || st === 'Đang giao hàng';
      } else if (effectiveStatus === 'cancelled') {
        matchStatus = st === 'Đã hủy' || st === 'Giao thất bại';
      } else if (effectiveStatus !== 'all') {
        matchStatus = st === effectiveStatus;
      }

      const payKey = getOrderPaymentKey(ord.paymentMethod);
      const matchPayment = paymentFilter === 'all' || payKey === paymentFilter;

      return matchSearch && matchStatus && matchPayment;
    });

    if (sortBy === 'total-desc') {
      filtered.sort((a, b) => (b.total || 0) - (a.total || 0));
    } else if (sortBy === 'total-asc') {
      filtered.sort((a, b) => (a.total || 0) - (b.total || 0));
    }

    const tbody = document.getElementById('ordersTableBody');
    const emptyState = document.getElementById('ordersEmptyState');
    if (!tbody) return;

    if (filtered.length === 0) {
      tbody.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    tbody.innerHTML = filtered
      .map((ord) => {
        const cust = ord.customer || {};
        const items = Array.isArray(ord.items) ? ord.items : [];
        const firstItem = items[0] ? `${items[0].name} (x${items[0].quantity || 1})` : 'Không có sản phẩm';
        const extraItems = items.length > 1 ? `+ ${items.length - 1} sản phẩm khác` : '';
        const statusText = ord.status || 'Chờ xác nhận';
        const flow = ORDER_STATUS_FLOW[statusText] || ORDER_STATUS_FLOW['Chờ xác nhận'];

        const trackingBadge = ord.trackingCode
          ? `<span class="order-tracking-pill"><i class="fa-solid fa-truck-fast"></i> ${escapeHTML(ord.trackingCode)}</span>`
          : '';

        const advanceBtn = flow.nextStatus
          ? `<button type="button" class="btn-order-advance" data-ord-action="advance" data-id="${escapeHTML(ord.id)}" title="Chuyển sang: ${escapeHTML(flow.nextStatus)}">
               <i class="fa-solid ${flow.nextIcon}"></i> ${escapeHTML(flow.nextLabel)}
             </button>`
          : '';

        return `
          <tr>
            <td class="order-id-cell">
              <strong>${escapeHTML(ord.id)}</strong>
              <small>${escapeHTML(ord.date || '--')}</small>
              ${trackingBadge}
            </td>
            <td class="order-customer-cell">
              <strong>${escapeHTML(cust.name || 'Khách lẻ')}</strong>
              <small>${escapeHTML(cust.phone || '--')}</small>
            </td>
            <td class="order-items-cell">
              <span>${escapeHTML(firstItem)}</span>
              ${extraItems ? `<small>${escapeHTML(extraItems)}</small>` : ''}
            </td>
            <td>
              <strong style="color:#34d399;">${formatCurrency(ord.total || 0)}</strong>
              ${ord.discount > 0 ? `<small style="display:block;color:#fbbf24;font-size:11px;">Giảm ${formatCurrency(ord.discount)}</small>` : ''}
            </td>
            <td><small style="color:#cbd5e1;">${escapeHTML(ord.paymentMethod || 'COD')}</small></td>
            <td>
              <span class="status-badge ${flow.badgeClass}">${escapeHTML(statusText)}</span>
            </td>
            <td style="text-align: right;">
              <div class="action-btn-group">
                ${advanceBtn}
                <button type="button" class="btn-icon-action" data-ord-action="view" data-id="${escapeHTML(ord.id)}" title="Xem chi tiết & cập nhật đơn">
                  <i class="fa-solid fa-eye"></i>
                </button>
                <button type="button" class="btn-icon-action btn-delete" data-ord-action="delete" data-id="${escapeHTML(ord.id)}" title="Xóa đơn hàng">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function handleOrdersTableAction(e) {
    const btn = e.target.closest('button[data-ord-action]');
    if (!btn) return;

    const action = btn.dataset.ordAction;
    const orderId = btn.dataset.id;
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;

    if (action === 'advance') {
      const currentStatus = target.status || 'Chờ xác nhận';
      const flow = ORDER_STATUS_FLOW[currentStatus];
      if (!flow || !flow.nextStatus) return;

      updateOrderRecord(orderId, { newStatus: flow.nextStatus });
      showToast(`Đơn ${orderId} đã chuyển sang "${flow.nextStatus}"!`);
      return;
    }

    if (action === 'view') {
      openOrderDetailModal(orderId);
      return;
    }

    if (action === 'delete') {
      if (!confirm(`Bạn có chắc chắn muốn xóa vĩnh viễn đơn hàng ${orderId}?`)) return;
      const updated = orders.filter((o) => o.id !== orderId);
      saveOrdersList(updated);
      renderOrdersTable();
      renderOverview();
      showToast(`Đã xóa đơn hàng ${orderId}!`);
    }
  }

  function openOrderDetailModal(orderId) {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    const cust = order.customer || {};
    const items = Array.isArray(order.items) ? order.items : [];
    const statusText = order.status || 'Chờ xác nhận';
    const history = Array.isArray(order.statusHistory) && order.statusHistory.length > 0
      ? order.statusHistory
      : [{ status: statusText, time: order.date || '--', note: 'Đơn hàng được ghi nhận trên hệ thống' }];

    document.getElementById('orderModalIdTitle').textContent = order.id;

    const statusOptions = Object.keys(ORDER_STATUS_FLOW)
      .map((st) => `<option value="${escapeHTML(st)}" ${st === statusText ? 'selected' : ''}>${escapeHTML(st)}</option>`)
      .join('');

    const itemsHtml = items
      .map(
        (it) => `
          <div class="order-detail-item-row">
            <img src="${escapeHTML(it.image || 'img/Banner/Wlmouse-ma-gic-1200px.webp')}" alt="${escapeHTML(it.name)}" onerror="this.style.display='none'">
            <div class="order-detail-item-info">
              <strong>${escapeHTML(it.name)}</strong>
              <small>Đơn giá: ${formatCurrency(it.price || 0)} × ${Number(it.quantity) || 1}</small>
            </div>
            <strong style="color:#f1f5f9;">${formatCurrency((it.price || 0) * (Number(it.quantity) || 1))}</strong>
          </div>
        `
      )
      .join('');

    const timelineHtml = history
      .slice()
      .reverse()
      .map(
        (step) => `
          <div class="order-timeline-step">
            <strong>${escapeHTML(step.status)}</strong>
            <small>${escapeHTML(step.time || '--')} — ${escapeHTML(step.note || '')}</small>
          </div>
        `
      )
      .join('');

    document.getElementById('orderDetailBody').innerHTML = `
      <form id="orderUpdateForm">
        <div class="order-detail-section">
          <h4><i class="fa-solid fa-sliders" style="color:#38bdf8;"></i> Xử lý trạng thái &amp; Vận chuyển</h4>
          <div class="form-row-2">
            <div class="form-group">
              <label for="orderModalStatusSelect">Trạng thái đơn hàng</label>
              <select id="orderModalStatusSelect">${statusOptions}</select>
            </div>
            <div class="form-group">
              <label for="orderModalTrackingInput">Mã vận đơn</label>
              <input type="text" id="orderModalTrackingInput" value="${escapeHTML(order.trackingCode || '')}" placeholder="Tự động tạo khi chuyển sang Đang giao hàng">
            </div>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label for="orderModalInternalNote">Ghi chú nội bộ (Admin)</label>
            <input type="text" id="orderModalInternalNote" value="${escapeHTML(order.internalNote || '')}" placeholder="VD: Đã gọi xác nhận với khách, đóng gói kèm feet chuột...">
          </div>
        </div>

        <div class="order-detail-section">
          <h4><i class="fa-solid fa-user" style="color:#34d399;"></i> Thông tin giao nhận</h4>
          <div class="user-detail-grid" style="margin-bottom:0;">
            <div class="user-detail-box">
              <span>Người nhận &amp; SĐT</span>
              <strong>${escapeHTML(cust.name || '--')} • ${escapeHTML(cust.phone || '--')}</strong>
            </div>
            <div class="user-detail-box">
              <span>Email &amp; Thanh toán</span>
              <strong>${escapeHTML(cust.email || 'Không có')} • ${escapeHTML(order.paymentMethod || 'COD')}</strong>
            </div>
            <div class="user-detail-box">
              <span>Địa chỉ giao hàng</span>
              <strong>${escapeHTML(cust.address || '--')}</strong>
            </div>
            <div class="user-detail-box">
              <span>Ghi chú của khách</span>
              <strong>${escapeHTML(cust.note || 'Không có ghi chú')}</strong>
            </div>
          </div>
        </div>

        <div class="order-detail-section">
          <h4><i class="fa-solid fa-bag-shopping" style="color:#fbbf24;"></i> Sản phẩm (${items.length})</h4>
          <div class="order-detail-items">${itemsHtml}</div>
          <div class="order-bill-summary">
            <div class="order-bill-row"><span>Tạm tính</span><span>${formatCurrency(order.subtotal || 0)}</span></div>
            <div class="order-bill-row"><span>Phí vận chuyển</span><span>${formatCurrency(order.shipping || 0)}</span></div>
            <div class="order-bill-row"><span>Giảm giá / Voucher</span><span>-${formatCurrency(order.discount || 0)}</span></div>
            <div class="order-bill-row total"><span>Tổng thanh toán</span><span>${formatCurrency(order.total || 0)}</span></div>
          </div>
        </div>

        <div class="order-detail-section">
          <h4><i class="fa-solid fa-clock-rotate-left" style="color:#a78bfa;"></i> Lịch sử xử lý</h4>
          <div class="order-timeline">${timelineHtml}</div>
        </div>

        <div class="admin-modal-footer">
          <button type="button" class="btn-admin-secondary" id="btnPrintOrderSlip">
            <i class="fa-solid fa-print"></i> In phiếu giao hàng
          </button>
          <button type="button" class="btn-admin-secondary" id="btnCancelOrderModal">Đóng</button>
          <button type="submit" class="btn-admin-primary">
            <i class="fa-solid fa-floppy-disk"></i> Lưu cập nhật
          </button>
        </div>
      </form>
    `;

    document.getElementById('btnCancelOrderModal').addEventListener('click', closeOrderDetailModal);
    document.getElementById('btnPrintOrderSlip').addEventListener('click', () => printOrderSlip(orderId));
    document.getElementById('orderUpdateForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const newStatus = document.getElementById('orderModalStatusSelect').value;
      const trackingCode = document.getElementById('orderModalTrackingInput').value;
      const internalNote = document.getElementById('orderModalInternalNote').value;
      updateOrderRecord(orderId, { newStatus, trackingCode, internalNote });
      closeOrderDetailModal();
      showToast(`Đã cập nhật đơn hàng ${orderId}!`);
    });

    document.getElementById('orderDetailModalOverlay').classList.add('open');
  }

  function closeOrderDetailModal() {
    document.getElementById('orderDetailModalOverlay').classList.remove('open');
  }

  function printOrderSlip(orderId) {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    const cust = order.customer || {};
    const itemsRows = (order.items || [])
      .map(
        (it, i) => `
          <tr>
            <td style="padding:8px;border-bottom:1px solid #e2e8f0;">${i + 1}</td>
            <td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHTML(it.name)}</td>
            <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:center;">${Number(it.quantity) || 1}</td>
            <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatCurrency((it.price || 0) * (Number(it.quantity) || 1))}</td>
          </tr>
        `
      )
      .join('');

    const win = window.open('', '_blank', 'width=820,height=680');
    if (!win) {
      showToast('Trình duyệt đã chặn cửa sổ in. Vui lòng cho phép popup!');
      return;
    }
    win.document.write(`
      <!DOCTYPE html>
      <html lang="vi">
      <head>
        <meta charset="UTF-8">
        <title>Phiếu giao hàng ${escapeHTML(order.id)}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 28px; color: #0f172a; }
          .head { display: flex; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 18px; }
          h2 { margin: 0 0 4px; color: #15803d; }
          table { width: 100%; border-collapse: collapse; margin: 16px 0; }
          th { background: #f1f5f9; padding: 8px; text-align: left; border-bottom: 2px solid #cbd5e1; }
          .totals { text-align: right; margin-top: 12px; line-height: 1.7; }
          @media print { button { display: none; } }
        </style>
      </head>
      <body>
        <div class="head">
          <div>
            <h2>PHONG CÁCH XANH - GAMING GEAR SHOP</h2>
            <div>Phiếu xác nhận &amp; giao nhận đơn hàng</div>
          </div>
          <div style="text-align:right;">
            <strong>Mã đơn: ${escapeHTML(order.id)}</strong><br>
            <small>Ngày đặt: ${escapeHTML(order.date || '--')}</small><br>
            ${order.trackingCode ? `<small>Mã vận đơn: <strong>${escapeHTML(order.trackingCode)}</strong></small>` : ''}
          </div>
        </div>
        <p><strong>Người nhận:</strong> ${escapeHTML(cust.name || '--')} — <strong>SĐT:</strong> ${escapeHTML(cust.phone || '--')}</p>
        <p><strong>Địa chỉ:</strong> ${escapeHTML(cust.address || '--')}</p>
        <p><strong>Thanh toán:</strong> ${escapeHTML(order.paymentMethod || 'COD')}</p>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Sản phẩm</th>
              <th style="text-align:center;">SL</th>
              <th style="text-align:right;">Thành tiền</th>
            </tr>
          </thead>
          <tbody>${itemsRows}</tbody>
        </table>
        <div class="totals">
          <div>Tạm tính: ${formatCurrency(order.subtotal || 0)}</div>
          <div>Phí vận chuyển: ${formatCurrency(order.shipping || 0)}</div>
          <div>Giảm giá: -${formatCurrency(order.discount || 0)}</div>
          <div style="font-size:18px;font-weight:700;color:#15803d;">Tổng thu: ${formatCurrency(order.total || 0)}</div>
        </div>
        <button onclick="window.print()" style="margin-top:20px;padding:10px 18px;cursor:pointer;">In phiếu</button>
      </body>
      </html>
    `);
    win.document.close();
  }

  function exportOrdersToCsv() {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    if (orders.length === 0) {
      showToast('Chưa có đơn hàng nào để xuất CSV!');
      return;
    }

    const header = ['Ma don', 'Ngay dat', 'Khach hang', 'SDT', 'Dia chi', 'Tong tien', 'Thanh toan', 'Trang thai', 'Ma van don'];
    const rows = orders.map((ord) => {
      const cust = ord.customer || {};
      return [
        ord.id || '',
        ord.date || '',
        cust.name || '',
        cust.phone || '',
        cust.address || '',
        ord.total || 0,
        ord.paymentMethod || '',
        ord.status || 'Chờ xác nhận',
        ord.trackingCode || ''
      ]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(',');
    });

    const csvContent = '\uFEFF' + [header.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `don-hang-phong-cach-xanh.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất danh sách đơn hàng ra file CSV!');
  }

  // ===================== KHỞI TẠO SỰ KIỆN =====================
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Kiểm tra Route Guard: Phải là Admin mới được ở lại trang này
    const currentUser = window.PCX_AUTH ? window.PCX_AUTH.getCurrentUser() : null;
    if (!currentUser || currentUser.role !== 'admin') {
      alert('Cảnh báo: Bạn không có quyền truy cập khu vực Quản trị! Vui lòng đăng nhập với tài khoản Admin.');
      window.location.href = 'login.html';
      return;
    }

    // 2. Hiển thị tên Admin
    document.getElementById('adminDisplayName').textContent = currentUser.name;
    document.getElementById('adminGreetingName').textContent = currentUser.name;

    // 3. Đăng xuất
    document.getElementById('btnAdminLogout').addEventListener('click', () => {
      window.PCX_AUTH.logout();
      window.location.href = 'login.html';
    });

    // 4. Điều hướng Sidebar & Quick Cards
    document.querySelectorAll('.sidebar-link[data-section]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.dataset.section;
        window.location.hash = section;
        switchSection(section);
      });
    });

    document.querySelectorAll('.admin-quick-card[data-goto]').forEach((card) => {
      card.addEventListener('click', () => {
        const section = card.dataset.goto;
        window.location.hash = section;
        switchSection(section);
      });
    });

    // 5. Sự kiện Thống kê
    document.getElementById('statsPeriodFilter').addEventListener('change', renderStatistics);
    document.getElementById('btnRefreshStats').addEventListener('click', () => {
      renderStatistics();
      showToast('Đã làm mới số liệu thống kê!');
    });

    // 6. Sự kiện Quản lý sản phẩm
    document.getElementById('btnOpenAddProduct').addEventListener('click', () => openProductModal(null));
    const btnResetProducts = document.getElementById('btnResetProducts');
    if (btnResetProducts) {
      btnResetProducts.addEventListener('click', () => {
        if (!confirm('Khôi phục toàn bộ danh sách sản phẩm về dữ liệu mặc định ban đầu?')) return;
        if (typeof window.resetProductsData === 'function') {
          window.resetProductsData();
        }
        renderProductsTable();
        showToast('Đã khôi phục danh sách sản phẩm mặc định!');
      });
    }
    document.getElementById('btnCloseProductModal').addEventListener('click', closeProductModal);
    document.getElementById('btnCancelProductModal').addEventListener('click', closeProductModal);
    document.getElementById('productModalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'productModalOverlay') closeProductModal();
    });
    document.getElementById('prodImagePreset').addEventListener('change', (e) => {
      if (e.target.value) {
        document.getElementById('prodImageInput').value = e.target.value;
        updateProductImagePreview();
      }
    });
    document.getElementById('prodImageInput').addEventListener('input', updateProductImagePreview);
    document.getElementById('productForm').addEventListener('submit', handleProductFormSubmit);
    document.getElementById('productsTableBody').addEventListener('click', handleProductTableAction);
    document.getElementById('productSearchInput').addEventListener('input', renderProductsTable);
    document.getElementById('productCategoryFilter').addEventListener('change', renderProductsTable);
    document.getElementById('productBrandFilter').addEventListener('change', renderProductsTable);
    document.getElementById('productStatusFilter').addEventListener('change', renderProductsTable);
    document.getElementById('productSortFilter').addEventListener('change', renderProductsTable);

    // 7. Sự kiện Quản lý bài viết
    document.getElementById('btnOpenAddArticle').addEventListener('click', () => openArticleModal(null));
    document.getElementById('btnCloseArticleModal').addEventListener('click', closeArticleModal);
    document.getElementById('btnCancelArticleModal').addEventListener('click', closeArticleModal);
    document.getElementById('articleModalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'articleModalOverlay') closeArticleModal();
    });

    document.getElementById('articleImagePreset').addEventListener('change', (e) => {
      if (e.target.value) {
        document.getElementById('articleImageInput').value = e.target.value;
        updateImagePreview();
      }
    });
    document.getElementById('articleImageInput').addEventListener('input', updateImagePreview);
    document.getElementById('articleForm').addEventListener('submit', handleArticleFormSubmit);
    document.getElementById('articlesTableBody').addEventListener('click', handleTableAction);

    document.getElementById('articleSearchInput').addEventListener('input', renderArticlesTable);
    document.getElementById('articleCategoryFilter').addEventListener('change', renderArticlesTable);
    document.getElementById('articleStatusFilter').addEventListener('change', renderArticlesTable);

    // 8. Sự kiện Quản lý người dùng
    document.getElementById('btnOpenAddUser').addEventListener('click', () => openUserModal(null));
    const btnResetUsers = document.getElementById('btnResetUsers');
    if (btnResetUsers) {
      btnResetUsers.addEventListener('click', () => {
        if (!confirm('Khôi phục danh sách tài khoản về dữ liệu mặc định ban đầu?')) return;
        if (window.PCX_AUTH && typeof window.PCX_AUTH.resetUsers === 'function') {
          window.PCX_AUTH.resetUsers();
        }
        renderUsersTable();
        renderOverview();
        showToast('Đã khôi phục danh sách tài khoản mặc định!');
      });
    }
    document.getElementById('btnCloseUserModal').addEventListener('click', closeUserModal);
    document.getElementById('btnCancelUserModal').addEventListener('click', closeUserModal);
    document.getElementById('userModalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'userModalOverlay') closeUserModal();
    });
    document.getElementById('userForm').addEventListener('submit', handleUserFormSubmit);

    document.getElementById('btnCloseUserDetailModal').addEventListener('click', closeUserDetailModal);
    document.getElementById('userDetailModalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'userDetailModalOverlay') closeUserDetailModal();
    });

    document.getElementById('btnCloseUserPasswordModal').addEventListener('click', closeUserPasswordModal);
    document.getElementById('btnCancelUserPasswordModal').addEventListener('click', closeUserPasswordModal);
    document.getElementById('userPasswordModalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'userPasswordModalOverlay') closeUserPasswordModal();
    });
    document.getElementById('userPasswordForm').addEventListener('submit', handleUserPasswordSubmit);

    document.getElementById('usersTableBody').addEventListener('click', handleUsersTableAction);
    document.getElementById('userSearchInput').addEventListener('input', renderUsersTable);
    document.getElementById('userRoleFilter').addEventListener('change', renderUsersTable);
    document.getElementById('userStatusFilter').addEventListener('change', renderUsersTable);
    document.getElementById('userSortFilter').addEventListener('change', renderUsersTable);

    // 8b. Sự kiện Quản lý đơn hàng
    document.getElementById('ordersTableBody').addEventListener('click', handleOrdersTableAction);
    document.getElementById('orderSearchInput').addEventListener('input', renderOrdersTable);
    document.getElementById('orderStatusFilter').addEventListener('change', () => {
      activeOrderQuickFilter = 'all';
      document.querySelectorAll('.order-stat-filter').forEach((pill) => {
        pill.classList.toggle('active', pill.dataset.orderStatus === 'all');
      });
      renderOrdersTable();
    });
    document.getElementById('orderPaymentFilter').addEventListener('change', renderOrdersTable);
    document.getElementById('orderSortFilter').addEventListener('change', renderOrdersTable);
    document.getElementById('btnExportOrdersCsv').addEventListener('click', exportOrdersToCsv);
    document.getElementById('btnCloseOrderDetailModal').addEventListener('click', closeOrderDetailModal);
    document.getElementById('orderDetailModalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'orderDetailModalOverlay') closeOrderDetailModal();
    });
    document.querySelectorAll('.order-stat-filter').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeOrderQuickFilter = pill.dataset.orderStatus || 'all';
        document.getElementById('orderStatusFilter').value = 'all';
        document.querySelectorAll('.order-stat-filter').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        renderOrdersTable();
      });
    });

    // 9. Mở section theo hash URL hoặc mặc định Tổng quan
    const initialHash = window.location.hash.replace('#', '');
    switchSection(initialHash || 'overview');
  });
})();
