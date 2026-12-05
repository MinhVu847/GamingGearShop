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
    orders: {
      icon: 'fa-solid fa-boxes-stacked',
      title: 'Quản Lý Đơn Hàng',
      desc: 'Khu vực xử lý đơn hàng và vận chuyển đang được phát triển. Bạn có thể xem số liệu đơn hàng tại mục Thống kê.'
    },
    products: {
      icon: 'fa-solid fa-computer-mouse',
      title: 'Quản Lý Sản Phẩm',
      desc: 'Hiện cửa hàng đang kinh doanh danh mục sản phẩm Gaming Gear từ dữ liệu hệ thống. Giao diện chỉnh sửa chi tiết sẽ sớm được bổ sung.'
    },
    users: {
      icon: 'fa-solid fa-users',
      title: 'Quản Lý Người Dùng',
      desc: 'Quản lý danh sách tài khoản khách hàng và phân quyền quản trị viên.'
    },
    settings: {
      icon: 'fa-solid fa-sliders',
      title: 'Cài Đặt Hệ Thống',
      desc: 'Thiết lập thông tin cửa hàng Phong Cách Xanh, cấu hình thanh toán và thông báo.'
    }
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

    if (sectionName === 'overview' || sectionName === 'statistics' || sectionName === 'articles') {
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
    if (sectionName === 'statistics') renderStatistics();
    if (sectionName === 'articles') renderArticlesTable();
  }

  // ===================== TỔNG QUAN =====================
  function renderOverview() {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const users = loadJSON(STORAGE_KEYS.USERS, []);
    const articles = getArticles();
    const totalRevenue = orders.reduce((sum, ord) => sum + (ord.total || 0), 0);

    document.getElementById('adminStatOrders').textContent = `${orders.length} đơn`;
    document.getElementById('adminStatRevenue').textContent = formatCurrency(totalRevenue);
    document.getElementById('adminStatArticles').textContent = `${articles.length} bài`;
    document.getElementById('adminStatUsers').textContent = `${users.length} tài khoản`;
  }

  // ===================== THỐNG KÊ =====================
  function renderStatistics() {
    const orders = loadJSON(STORAGE_KEYS.ORDERS, []);
    const articles = getArticles();
    const products = Array.isArray(window.ALL_PRODUCTS) ? window.ALL_PRODUCTS : [];
    const period = document.getElementById('statsPeriodFilter')?.value || '6m';

    const realRevenue = orders.reduce((sum, ord) => sum + (ord.total || 0), 0);
    const avgOrder = orders.length > 0 ? realRevenue / orders.length : 0;
    const totalViews = articles.reduce((sum, art) => sum + (Number(art.views) || 0), 0);

    document.getElementById('kpiTotalRevenue').textContent = formatCurrency(realRevenue);
    document.getElementById('kpiAvgOrder').textContent = formatCurrency(avgOrder);
    document.getElementById('kpiTotalProducts').textContent = `${products.length || 24} món`;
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

    // 6. Sự kiện Quản lý bài viết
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

    // 7. Mở section theo hash URL hoặc mặc định Tổng quan
    const initialHash = window.location.hash.replace('#', '');
    switchSection(initialHash || 'overview');
  });
})();
