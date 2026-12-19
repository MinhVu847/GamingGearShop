/**
 * DỮ LIỆU SẢN PHẨM DÙNG CHUNG - PHONG CÁCH XANH (WORLDGEAR)
 * File: js/product.js
 * Cung cấp dữ liệu chi tiết cho product-detail.html và các trang danh mục.
 */

(function (global) {
  'use strict';

  const PRODUCT_STORAGE_KEY = 'pcx_products';

  const DEFAULT_PRODUCTS = [
    {
      id: 'mouse-01',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'Scyrox V6 8K Wireless',
      brand: 'Scyrox',
      subtitle: 'Chuột gaming không dây siêu nhẹ 40g, tặng kèm sẵn Dongle 8K',
      weight: 40,
      weightGroup: 'ultra',
      form: 'sym',
      grips: ['claw', 'fingertip'],
      connection: 'wireless-8k',
      price: 1550000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 24,
      isNew: true,
      badge: 'Mới',
      badgeType: 'new',
      specBadge: '40g · 8K',
      specs: ['PAW3950', 'Đối xứng', 'Kèm Dongle 8K'],
      stock: 15,
      status: 'Sẵn hàng',
      image: 'product/Mouse/scyrox v6/chu-t-khong-day-sieu-nh-scyrox-v6-di-kem-dongle-8k-42603647893749.webp',
      colors: [
        {
          label: 'Trắng',
          hex: '#f3f4f6',
          img: 'product/Mouse/scyrox v6/chu-t-khong-day-sieu-nh-scyrox-v6-di-kem-dongle-8k-42603647893749.webp'
        }
      ],
      gallery: [
        'product/Mouse/scyrox v6/chu-t-khong-day-sieu-nh-scyrox-v6-di-kem-dongle-8k-42603647893749.webp',
        'img/Articles/scyrox-v6s-chu-t-d-i-x-ng-kem-dongle-8k-1263058846.avif'
      ],
      highlights: [
        'Trọng lượng siêu nhẹ chỉ 40g giúp vẩy chuột nhanh và ít mỏi cổ tay',
        'Cảm biến flagship PixArt PAW3950 theo dõi chính xác trên mọi bề mặt',
        'Tặng kèm sẵn Dongle 8000Hz trong hộp, không cần mua rời',
        'Switch Omron Optical phản hồi tức thì, loại bỏ hiện tượng double-click'
      ],
      tagline: 'Siêu nhẹ 40g, tự do trong từng chuyển động',
      taglineDesc: 'Scyrox V6 8K Wireless sở hữu form đối xứng cân bằng cùng lớp phủ mịn bám tay, tối ưu cho game thủ FPS sử dụng kiểu cầm Claw hoặc Fingertip.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '40g (±2g)' },
        { label: 'Cảm biến', value: 'PixArt PAW3950 (30.000 DPI)' },
        { label: 'Polling Rate', value: '8000Hz (Kèm Dongle 8K)' },
        { label: 'Switch chính', value: 'Omron Optical' },
        { label: 'Kiểu dáng', value: 'Đối xứng (Claw / Fingertip)' },
        { label: 'Kết nối', value: 'Không dây 2.4GHz / Cáp USB-C' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '40g', label: 'Trọng lượng siêu nhẹ' },
        { value: 'PAW3950', label: 'Cảm biến cao cấp' },
        { value: '8000Hz', label: 'Tần số phản hồi' }
      ],
      featureBlocks: [
        {
          title: 'Cảm biến PAW3950 - Theo sát mọi chuyển động',
          desc: 'Trang bị cảm biến quang học PixArt PAW3950 hàng đầu với khả năng tracking mượt mà, độ trễ gần như bằng 0 ngay cả khi flick chuột ở tốc độ cao.',
          image: 'product/Mouse/scyrox v6/chu-t-khong-day-sieu-nh-scyrox-v6-di-kem-dongle-8k-42603647893749.webp'
        },
        {
          title: 'Polling Rate 8000Hz - Phản hồi tức thì',
          desc: 'Đầu thu 8K đi kèm sẵn trong hộp truyền tín hiệu nhanh gấp 8 lần chuột không dây thông thường, cho chuyển động con trỏ mượt mà trên màn hình tần số quét cao.',
          image: 'img/submenu/pulsar-jinggg-x-2800px.webp'
        }
      ],
      relatedIds: ['mouse-02', 'mouse-03', 'mouse-04', 'mouse-08']
    },
    {
      id: 'mouse-02',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'Razer Viper V4 Pro',
      brand: 'Razer',
      subtitle: 'Chuột esports không dây đối xứng chuẩn thi đấu chuyên nghiệp',
      weight: 54,
      weightGroup: 'light',
      form: 'sym',
      grips: ['claw', 'palm'],
      connection: 'wireless-8k',
      price: 3690000,
      oldPrice: 4100000,
      rating: '4.9',
      reviewCount: 41,
      isNew: true,
      badge: '-10%',
      badgeType: 'sale',
      specBadge: '54g · 8K',
      specs: ['Focus Pro 35K', 'Đối xứng', '8000Hz'],
      stock: 8,
      status: 'Sẵn hàng',
      image: 'product/Mouse/Razer/v4 pro/razer-viper-v4-pro-chu-t-khong-day-d-i-x-ng-8khz-1229087475.webp',
      colors: [
        {
          label: 'Đen',
          hex: '#111827',
          img: 'product/Mouse/Razer/v4 pro/razer-viper-v4-pro-chu-t-khong-day-d-i-x-ng-8khz-1229087475.webp'
        },
        {
          label: 'Trắng',
          hex: '#f3f4f6',
          img: 'product/Mouse/Razer/v4 pro/razer-viper-v4-pro-chu-t-khong-day-d-i-x-ng-8khz-1229087485.webp'
        }
      ],
      gallery: [
        'product/Mouse/Razer/v4 pro/razer-viper-v4-pro-chu-t-khong-day-d-i-x-ng-8khz-1229087475.webp',
        'product/Mouse/Razer/v4 pro/razer-viper-v4-pro-chu-t-khong-day-d-i-x-ng-8khz-1229087485.webp'
      ],
      highlights: [
        'Trọng lượng 54g cân bằng hoàn hảo không đục lỗ vỏ',
        'Cảm biến Razer Focus Pro 35K Gen-2 độ chính xác 99.8%',
        'Công nghệ không dây HyperPolling 8000Hz siêu ổn định',
        'Switch quang học Razer Gen-3 tuổi thọ 90 triệu lần nhấn'
      ],
      tagline: 'Chuẩn mực mới cho đấu trường Esports',
      taglineDesc: 'Được tinh chỉnh cùng các tuyển thủ hàng đầu thế giới, Viper V4 Pro mang lại sự ổn định tuyệt đối ở mọi mức DPI và tốc độ vẩy.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '54g' },
        { label: 'Cảm biến', value: 'Razer Focus Pro 35K Gen-2' },
        { label: 'Polling Rate', value: '8000Hz Wireless' },
        { label: 'Switch chính', value: 'Razer Optical Gen-3' },
        { label: 'Thời lượng pin', value: 'Lên đến 95 giờ (1000Hz)' },
        { label: 'Bảo hành', value: '24 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '54g', label: 'Thiết kế nguyên khối' },
        { value: '95h', label: 'Thời lượng pin tối đa' },
        { value: '8000Hz', label: 'HyperPolling Wireless' }
      ],
      featureBlocks: [
        {
          title: 'Focus Pro 35K - Theo dõi trên mọi bề mặt',
          desc: 'Cảm biến thế hệ mới hỗ trợ tinh chỉnh từng 1 DPI và hoạt động mượt mà ngay cả trên bề mặt lót chuột kính.',
          image: 'product/Mouse/Razer/v4 pro/razer-viper-v4-pro-chu-t-khong-day-d-i-x-ng-8khz-1229087475.webp'
        },
        {
          title: 'Lớp phủ mượt bám tay khi thi đấu cường độ cao',
          desc: 'Bề mặt hoàn thiện nhám mịn giúp giữ chắc form tay trong những pha xử lý căng thẳng.',
          image: 'product/Mouse/Razer/v4 pro/razer-viper-v4-pro-chu-t-khong-day-d-i-x-ng-8khz-1229087485.webp'
        }
      ],
      relatedIds: ['mouse-01', 'mouse-03', 'mouse-04', 'mouse-07']
    },
    {
      id: 'mouse-03',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'Pulsar X2H Jinggg Edition',
      brand: 'Pulsar',
      subtitle: 'Phiên bản giới hạn tối ưu cho kiểu cầm Claw Grip',
      weight: 47,
      weightGroup: 'light',
      form: 'sym',
      grips: ['claw'],
      connection: 'wireless-8k',
      price: 2790000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 19,
      isNew: true,
      badge: 'PRO Series',
      badgeType: 'new',
      specBadge: '47g · 8K',
      specs: ['XS-1 Sensor', 'Lưng cao', '8K Ready'],
      stock: 4,
      status: 'Sẵn hàng',
      image: 'img/submenu/pulsar-jinggg-x-2800px.webp',
      colors: [
        { label: 'Jinggg Edition', hex: '#ef4444', img: 'img/submenu/pulsar-jinggg-x-2800px.webp' }
      ],
      gallery: [
        'img/submenu/pulsar-jinggg-x-2800px.webp',
        'img/Articles/driver-chuot-theo-hang-pulsar-x2-v3.avif'
      ],
      highlights: [
        'Phiên bản hợp tác đặc biệt cùng tuyển thủ Valorant Jinggg',
        'Phần lưng gù cao hỗ trợ điểm tựa lòng bàn tay khi cầm Claw',
        'Cảm biến độc quyền Pulsar XS-1 hỗ trợ 8000Hz'
      ],
      tagline: 'Thiết kế lưng cao cho những pha Entry sắc bén',
      taglineDesc: 'X2H Jinggg Edition kết hợp phần eo thon gọn và gù lưng cao giúp khóa tay chắc chắn khi aim.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '47g' },
        { label: 'Cảm biến', value: 'Pulsar XS-1 (32.000 DPI)' },
        { label: 'Polling Rate', value: 'Hỗ trợ 8000Hz' },
        { label: 'Kiểu cầm tối ưu', value: 'Claw Grip' },
        { label: 'Bảo hành', value: '24 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '47g', label: 'Trọng lượng cân bằng' },
        { value: '32.000', label: 'DPI tối đa XS-1' },
        { value: '8000Hz', label: 'Tương thích Dongle 8K' }
      ],
      relatedIds: ['mouse-01', 'mouse-02', 'mouse-09', 'mouse-04']
    },
    {
      id: 'mouse-04',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'WLmouse Beast G Silver',
      brand: 'WLmouse',
      subtitle: 'Khung hợp kim Magie siêu nhẹ 39g bền bỉ',
      weight: 39,
      weightGroup: 'ultra',
      form: 'sym',
      grips: ['claw', 'fingertip'],
      connection: 'wireless-8k',
      price: 3250000,
      oldPrice: null,
      rating: '4.9',
      reviewCount: 15,
      isNew: true,
      badge: 'Magie',
      badgeType: 'new',
      specBadge: '39g · Magie',
      specs: ['PAW3950 HS', 'Magnesium', '8K Wireless'],
      stock: 12,
      status: 'Sẵn hàng',
      image: 'img/submenu/Wlmouse-Beast-G-Silver-2800px.webp',
      colors: [
        { label: 'Bạc', hex: '#cbd5e1', img: 'img/submenu/Wlmouse-Beast-G-Silver-2800px.webp' }
      ],
      gallery: [
        'img/submenu/Wlmouse-Beast-G-Silver-2800px.webp',
        'img/Banner/Wlmouse-ma-gic-1200px.webp'
      ],
      highlights: [
        'Khung hợp kim Magie cao cấp chỉ nặng 39g nhưng cực kỳ cứng cáp',
        'Kèm sẵn Dongle 8K thiết kế riêng ấn tượng',
        'Cảm biến PAW3950 HS tùy biến hiệu năng cao'
      ],
      tagline: 'Nhẹ như không, cứng cáp từ hợp kim Magie',
      taglineDesc: 'Sự kết hợp giữa gia công CNC chính xác và vật liệu Magie giúp Beast G đạt trọng lượng mơ ước 39g mà không bị ọp ẹp.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '39g' },
        { label: 'Chất liệu vỏ', value: 'Hợp kim Magie CNC' },
        { label: 'Cảm biến', value: 'PAW3950 HS' },
        { label: 'Polling Rate', value: '8000Hz Wireless' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '39g', label: 'Vỏ Magie siêu nhẹ' },
        { value: 'PAW3950', label: 'Cảm biến Flagship' },
        { value: '8000Hz', label: 'Kết nối không dây' }
      ],
      relatedIds: ['mouse-01', 'mouse-02', 'mouse-03', 'mouse-10']
    },
    {
      id: 'mouse-07',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'Lamzu Thorn V2 Wireless',
      brand: 'Lamzu',
      subtitle: 'Chuột công thái học siêu nhẹ ôm tay 8KHz',
      weight: 52,
      weightGroup: 'light',
      form: 'ergo',
      grips: ['palm', 'claw'],
      connection: 'wireless-8k',
      price: 2390000,
      oldPrice: null,
      rating: '4.9',
      reviewCount: 28,
      isNew: true,
      badge: 'Mới',
      badgeType: 'new',
      specBadge: '52g · Ergo',
      specs: ['PAW3950', 'Công thái học', 'Pin 80h'],
      stock: 18,
      status: 'Sẵn hàng',
      image: 'img/hero/Lamzu_Thorn_v2_2800px.webp',
      colors: [
        { label: 'Đen', hex: '#1f2937', img: 'img/hero/Lamzu_Thorn_v2_2800px.webp' }
      ],
      gallery: ['img/hero/Lamzu_Thorn_v2_2800px.webp'],
      highlights: [
        'Dáng công thái học ôm trọn lòng bàn tay cho người thuận tay phải',
        'Trọng lượng 52g nhẹ vượt trội trong phân khúc chuột Ergo',
        'Pin dùng lên tới 80 giờ liên tục ở chế độ 1000Hz'
      ],
      tagline: 'Công thái học nhẹ nhàng, chơi game cả ngày không mỏi',
      taglineDesc: 'Lamzu Thorn V2 nâng cấp cảm biến PAW3950 và kết cấu vỏ chắc chắn hơn, phù hợp cả Palm Grip lẫn Relaxed Claw.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '52g' },
        { label: 'Form chuột', value: 'Công thái học (Tay phải)' },
        { label: 'Cảm biến', value: 'PixArt PAW3950' },
        { label: 'Thời lượng pin', value: '80 giờ' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '52g', label: 'Chuột Ergo siêu nhẹ' },
        { value: '80h', label: 'Thời lượng pin' },
        { value: '8000Hz', label: 'Hỗ trợ Polling cao' }
      ],
      relatedIds: ['mouse-02', 'mouse-01', 'mouse-08', 'mouse-04']
    },
    {
      id: 'mouse-08',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'RAWM Leviathan V4 GT',
      brand: 'RAWM',
      subtitle: 'Chuột gaming đối xứng giá tốt 8KHz',
      weight: 44,
      weightGroup: 'ultra',
      form: 'sym',
      grips: ['claw', 'fingertip'],
      connection: 'wireless-8k',
      price: 1390000,
      oldPrice: 1590000,
      rating: '4.8',
      reviewCount: 33,
      isNew: true,
      badge: '-13%',
      badgeType: 'sale',
      specBadge: '44g · 8K',
      specs: ['PAW3950', 'Hot-swap Switch', '8K Wireless'],
      stock: 24,
      status: 'Sẵn hàng',
      image: 'img/hero/RAWM-Lev-v4-gt-2800px.webp',
      colors: [
        { label: 'Đen', hex: '#111827', img: 'img/hero/RAWM-Lev-v4-gt-2800px.webp' }
      ],
      gallery: ['img/hero/RAWM-Lev-v4-gt-2800px.webp'],
      highlights: [
        'Hỗ trợ Hot-swap thay nhanh switch chuột không cần hàn',
        'Trọng lượng 44g cùng cảm biến PAW3950 trong tầm giá dễ tiếp cận',
        'Tương thích kết nối 8K Wireless mượt mà'
      ],
      tagline: 'Hiệu năng flagship trong tầm giá dễ tiếp cận',
      taglineDesc: 'RAWM Leviathan V4 GT nổi bật với khả năng thay switch nóng tiện lợi và cảm giác bấm giòn, phản hồi nhanh.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '44g' },
        { label: 'Cảm biến', value: 'PixArt PAW3950' },
        { label: 'Tính năng đặc biệt', value: 'Hot-swap Switch' },
        { label: 'Polling Rate', value: '8000Hz Wireless' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '44g', label: 'Trọng lượng nhẹ' },
        { value: 'Hot-swap', label: 'Thay switch dễ dàng' },
        { value: '8000Hz', label: 'Tần số phản hồi' }
      ],
      relatedIds: ['mouse-01', 'mouse-02', 'mouse-07', 'mouse-03']
    },
    {
      id: 'mouse-09',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'Pulsar x Yuki Aim X2H',
      brand: 'Pulsar',
      subtitle: 'Phiên bản collab Yuki Aim độc quyền',
      weight: 49,
      weightGroup: 'light',
      form: 'sym',
      grips: ['claw'],
      connection: 'wireless-4k',
      price: 3150000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 12,
      isNew: true,
      badge: 'Limited',
      badgeType: 'new',
      specBadge: '49g · 4K',
      specs: ['PAW3395', 'Superglide', '4K Dongle'],
      stock: 3,
      status: 'Sẵn hàng',
      image: 'img/hero/yuki-aim-pulsar-2800px.webp',
      colors: [
        { label: 'Yuki Aim', hex: '#e5e7eb', img: 'img/hero/yuki-aim-pulsar-2800px.webp' }
      ],
      gallery: ['img/hero/yuki-aim-pulsar-2800px.webp'],
      highlights: [
        'Họa tiết Yuki Aim sưu tầm giới hạn số lượng',
        'Trang bị sẵn feet kính Superglide lướt cực mượt',
        'Kèm Dongle 4K đồng bộ họa tiết trong hộp'
      ],
      tagline: 'Phiên bản sưu tầm giới hạn cho cộng đồng FPS',
      taglineDesc: 'Sự kết hợp giữa thiết kế X2H trứ danh và nghệ thuật đặc trưng từ Yuki Aim.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '49g' },
        { label: 'Cảm biến', value: 'PixArt PAW3395' },
        { label: 'Feet chuột', value: 'Pulsar Superglide Glass' },
        { label: 'Polling Rate', value: '4000Hz (Kèm Dongle)' },
        { label: 'Bảo hành', value: '24 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '49g', label: 'Trọng lượng nhẹ' },
        { value: 'Superglide', label: 'Feet kính mặc định' },
        { value: '4000Hz', label: 'Kết nối không dây' }
      ],
      relatedIds: ['mouse-03', 'mouse-01', 'mouse-02', 'mouse-04']
    },
    {
      id: 'mouse-10',
      category: 'mouse',
      categoryName: 'Chuột Gaming',
      categoryUrl: 'mousecategory.html',
      name: 'WLmouse Beast X Max 8K',
      brand: 'WLmouse',
      subtitle: 'Form lớn khung Magie cho tay trung - to',
      weight: 42,
      weightGroup: 'ultra',
      form: 'sym',
      grips: ['palm', 'claw'],
      connection: 'wireless-8k',
      price: 3490000,
      oldPrice: null,
      rating: '4.9',
      reviewCount: 18,
      isNew: false,
      badge: null,
      badgeType: null,
      specBadge: '42g · Magie',
      specs: ['PAW3950 HS', 'Size L', '8K Dongle'],
      stock: 6,
      status: 'Sẵn hàng',
      image: 'img/Banner/Wlmouse-ma-gic-1200px.webp',
      colors: [
        { label: 'Magic Silver', hex: '#94a3b8', img: 'img/Banner/Wlmouse-ma-gic-1200px.webp' }
      ],
      gallery: [
        'img/Banner/Wlmouse-ma-gic-1200px.webp',
        'img/submenu/Wlmouse-Beast-G-Silver-2800px.webp'
      ],
      highlights: [
        'Kích thước Size L thoải mái cho người có bàn tay lớn',
        'Khung Magie siêu nhẹ chỉ 42g',
        'Cảm biến PAW3950 HS & Dongle 8K đi kèm'
      ],
      tagline: 'Form lớn thoải mái, nhẹ chỉ 42g',
      taglineDesc: 'Dành riêng cho game thủ tay to yêu thích cảm giác cầm chắc chắn nhưng vẫn siêu nhẹ.',
      detailSpecs: [
        { label: 'Trọng lượng', value: '42g' },
        { label: 'Kích thước', value: 'Size L (Tay trung - to)' },
        { label: 'Cảm biến', value: 'PAW3950 HS' },
        { label: 'Polling Rate', value: '8000Hz Wireless' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '42g', label: 'Khung Magie Size L' },
        { value: 'PAW3950', label: 'Cảm biến cao cấp' },
        { value: '8000Hz', label: 'Kèm Dongle 8K' }
      ],
      relatedIds: ['mouse-04', 'mouse-02', 'mouse-01', 'mouse-07']
    },
    {
      id: 'bc-01',
      category: 'mousepad',
      categoryName: 'Lót Chuột',
      categoryUrl: 'mousepadcategory.html',
      padType: 'cloth',
      speedType: 'balanced',
      name: 'Pulsar ParaControl V2',
      brand: 'Pulsar',
      subtitle: 'Lót chuột vải tốc độ trung bình (Medium Speed), kiểm soát chính xác',
      price: 231000,
      oldPrice: 299000,
      rating: '4.9',
      reviewCount: 42,
      isNew: false,
      badge: '-23%',
      badgeType: 'sale',
      specBadge: 'Control · 4mm',
      specs: ['Bề mặt Control', 'Đế cao su chống trượt', 'Bo viền chìm'],
      stock: 20,
      status: 'Sẵn hàng',
      image: 'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123616305397.webp',
      colors: [
        {
          label: 'Đỏ / Đen',
          hex: '#dc2626',
          img: 'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123616305397.webp'
        },
        {
          label: 'Đen',
          hex: '#111827',
          img: 'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123613683957.avif'
        }
      ],
      gallery: [
        'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123616305397.webp',
        'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123613683957.avif',
        'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123640226037.avif',
        'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123641274613.avif',
        'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123641307381.avif',
        'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123641340149.avif',
        'product/Mouse pad/Pulsa/Pulsa paracontrol v2/lot-chu-t-pulsar-paracontrol-v2-medium-speed-s-d-n-xxl-size-m-i-38123641405685.avif'
      ],
      highlights: [
        'Bề mặt dệt đặc biệt cho độ cân bằng giữa tốc độ lướt và lực dừng (Stopping Power)',
        'Đường may bo viền thấp hơn bề mặt giúp cổ tay di chuyển mượt mà không cấn',
        'Đế cao su tự nhiên chống trượt 360° bám chặt trên mặt bàn'
      ],
      tagline: 'Cân bằng hoàn hảo giữa tốc độ và kiểm soát',
      taglineDesc: 'Pulsar ParaControl V2 phù hợp cho cả game FPS cần vẩy tâm nhanh lẫn tác vụ cần độ chính xác cao.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Pulsar' },
        { label: 'Bề mặt', value: 'Vải dệt Medium Speed / Control' },
        { label: 'Độ dày', value: '4mm' },
        { label: 'Đế', value: 'Cao su tự nhiên chống trượt' },
        { label: 'Bo viền', value: 'Khâu chìm (Low-profile stitching)' }
      ],
      keyMetrics: [
        { value: '4mm', label: 'Độ dày êm ái' },
        { value: 'Medium', label: 'Tốc độ cân bằng' },
        { value: '360°', label: 'Chống trượt ổn định' }
      ],
      relatedIds: ['bc-03', 'bc-04', 'mv-04', 'mouse-01']
    },
    {
      id: 'bc-03',
      category: 'mousepad',
      categoryName: 'Lót Chuột',
      categoryUrl: 'mousepadcategory.html',
      padType: 'cloth',
      speedType: 'balanced',
      name: 'Artisan Ninja FX Zero',
      brand: 'Artisan',
      subtitle: 'Lót chuột vải cao cấp Made in Japan chuẩn Esports',
      price: 1320000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 56,
      isNew: false,
      badge: 'Best Seller',
      badgeType: 'new',
      specBadge: 'FX Zero · Japan',
      specs: ['Made in Japan', 'Đế Poron', 'Control cân bằng'],
      stock: 10,
      status: 'Sẵn hàng',
      image: 'product/Mouse pad/Artisan/Artisan zero/lot-chu-t-v-i-artisan-ninja-fx-zero-1167254172.webp',
      colors: [
        {
          label: 'Đen',
          hex: '#111827',
          img: 'product/Mouse pad/Artisan/Artisan zero/lot-chu-t-v-i-artisan-ninja-fx-zero-1167254172.webp'
        },
        {
          label: 'Cam Daidai',
          hex: '#f97316',
          img: 'product/Mouse pad/Artisan/Artisan zero/lot-chu-t-v-i-artisan-ninja-fx-zero-1167254174.jpg'
        }
      ],
      gallery: [
        'product/Mouse pad/Artisan/Artisan zero/lot-chu-t-v-i-artisan-ninja-fx-zero-1167254172.webp',
        'product/Mouse pad/Artisan/Artisan zero/lot-chu-t-v-i-artisan-ninja-fx-zero-1167254174.jpg',
        'product/Mouse pad/Artisan/Artisan zero/lot-chu-t-v-i-artisan-ninja-fx-zero-1167254175.webp'
      ],
      highlights: [
        'Sản xuất tại Nhật Bản với độ hoàn thiện đồng nhất tuyệt đối',
        'Đế Poron cao cấp bám dính mặt bàn chắc chắn',
        'Bề mặt kiểm soát mượt mà, không bị ảnh hưởng nhiều bởi độ ẩm'
      ],
      tagline: 'Chuẩn mực lót chuột vải thi đấu chuyên nghiệp',
      taglineDesc: 'Artisan Ninja FX Zero là lựa chọn hàng đầu của các tuyển thủ Valorant và CS2 trên toàn thế giới.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Artisan (Nhật Bản)' },
        { label: 'Độ cứng đế', value: 'Soft / Mid / XSoft' },
        { label: 'Đế', value: 'Poron Nhật Bản' }
      ],
      keyMetrics: [
        { value: 'Japan', label: 'Sản xuất tại Nhật' },
        { value: 'Poron', label: 'Đế bám siêu chắc' },
        { value: 'Zero', label: 'Kiểm soát chuẩn xác' }
      ],
      relatedIds: ['bc-01', 'bc-04', 'mv-04', 'mouse-02']
    },
    {
      id: 'bc-04',
      category: 'mousepad',
      categoryName: 'Lót Chuột',
      categoryUrl: 'mousepadcategory.html',
      padType: 'cloth',
      speedType: 'control',
      name: 'Pulsar ParaBrake V2',
      brand: 'Pulsar',
      subtitle: 'Lót chuột vải chuyên Control lực dừng cao',
      price: 599000,
      oldPrice: null,
      rating: '4.8',
      reviewCount: 14,
      isNew: false,
      badge: 'Control',
      badgeType: 'new',
      specBadge: 'Slow Speed',
      specs: ['Lực dừng cao', 'Bo viền chìm', 'Đế cao su tự nhiên'],
      stock: 12,
      status: 'Sẵn hàng',
      image: 'product/Mouse pad/Pulsa/Pulsa parabrake v2/lot-chu-t-pulsar-parabrake-v2-slow-speed-xl-d-n-xxl-41639916306677.webp',
      colors: [
        {
          label: 'Đen',
          hex: '#111827',
          img: 'product/Mouse pad/Pulsa/Pulsa parabrake v2/lot-chu-t-pulsar-parabrake-v2-slow-speed-xl-d-n-xxl-41639916306677.webp'
        }
      ],
      gallery: [
        'product/Mouse pad/Pulsa/Pulsa parabrake v2/lot-chu-t-pulsar-parabrake-v2-slow-speed-xl-d-n-xxl-41639916306677.webp'
      ],
      highlights: [
        'Tối ưu lực hãm khi dừng tâm trong các tựa game bắn súng chiến thuật',
        'Đường khâu viền thấp không gây cấn tay'
      ],
      tagline: 'Kiểm soát tối đa từng pha kê tâm',
      taglineDesc: 'Thiết kế dành riêng cho người chơi yêu thích bề mặt chậm, ổn định.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Pulsar' },
        { label: 'Tốc độ', value: 'Slow Speed (Control)' },
        { label: 'Độ dày', value: '4mm' }
      ],
      keyMetrics: [
        { value: 'Slow', label: 'Chuyên Control' },
        { value: '4mm', label: 'Độ dày êm ái' }
      ],
      relatedIds: ['bc-01', 'bc-03', 'mv-04', 'mouse-01']
    },
    {
      id: 'mv-01',
      category: 'mousepad',
      categoryName: 'Lót Chuột Kính',
      categoryUrl: 'mousepadcategory.html',
      padType: 'glass',
      speedType: 'speed',
      name: '1337GEAR MIU Glass Mousepad',
      brand: '1337GEAR',
      subtitle: 'Lót chuột kính cường lực siêu mượt, độ bền vĩnh cửu',
      price: 3290000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 9,
      isNew: true,
      badge: 'Mới',
      badgeType: 'new',
      specBadge: 'Glass · Speed',
      specs: ['Kính cường lực', 'Đế Silicone toàn phần', 'Dễ vệ sinh'],
      stock: 5,
      status: 'Sẵn hàng',
      image: 'product/Mouse pad/Glass mousepad/1337gear/1337gear-miu-lot-chu-t-kinh-c-ng-l-c-1253948917.webp',
      colors: [
        {
          label: 'MIU Edition',
          hex: '#e2e8f0',
          img: 'product/Mouse pad/Glass mousepad/1337gear/1337gear-miu-lot-chu-t-kinh-c-ng-l-c-1253948917.webp'
        }
      ],
      gallery: [
        'product/Mouse pad/Glass mousepad/1337gear/1337gear-miu-lot-chu-t-kinh-c-ng-l-c-1253948917.webp'
      ],
      highlights: [
        'Bề mặt kính xử lý vi mô cho cảm giác lướt mượt mà không ma sát tĩnh',
        'Không bị mòn theo thời gian, dễ dàng lau chùi'
      ],
      tagline: 'Tốc độ thuần khiết trên bề mặt kính',
      taglineDesc: '1337GEAR MIU mang lại trải nghiệm tracking mượt mà và ổn định tuyệt đối.',
      detailSpecs: [
        { label: 'Chất liệu', value: 'Kính cường lực Aluminosilicate' },
        { label: 'Đế', value: 'Silicone bám bàn toàn phần' }
      ],
      keyMetrics: [
        { value: 'Glass', label: 'Kính cường lực' },
        { value: '0%', label: 'Mài mòn bề mặt' }
      ],
      relatedIds: ['mv-02', 'bc-01', 'bc-03', 'mouse-02']
    },
    {
      id: 'mv-02',
      category: 'mousepad',
      categoryName: 'Lót Chuột Kính',
      categoryUrl: 'mousepadcategory.html',
      padType: 'glass',
      speedType: 'speed',
      name: '1337gear SHION 紫苑 Glass Mousepad',
      brand: '1337GEAR',
      subtitle: 'Lót chuột kính cường lực phiên bản SHION giới hạn',
      price: 3390000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 7,
      isNew: true,
      badge: 'Limited',
      badgeType: 'new',
      specBadge: 'Glass · Limited',
      specs: ['Kính cường lực', 'Họa tiết SHION', 'Đế Silicone'],
      stock: 4,
      status: 'Sẵn hàng',
      image: 'product/Mouse pad/Glass mousepad/1337gear/1337gear-shion-lot-chu-t-kinh-c-ng-l-c-1253948911.webp',
      colors: [
        {
          label: 'SHION',
          hex: '#8b5cf6',
          img: 'product/Mouse pad/Glass mousepad/1337gear/1337gear-shion-lot-chu-t-kinh-c-ng-l-c-1253948911.webp'
        }
      ],
      gallery: [
        'product/Mouse pad/Glass mousepad/1337gear/1337gear-shion-lot-chu-t-kinh-c-ng-l-c-1253948911.webp',
        'img/hero/1337gear-shion.webp'
      ],
      highlights: [
        'Họa tiết nghệ thuật SHION 紫苑 sắc nét dưới lớp kính cường lực',
        'Cạnh kính bo tròn 2.5D êm ái khi tựa cổ tay'
      ],
      tagline: 'Nghệ thuật và hiệu năng hội tụ',
      taglineDesc: 'Phiên bản lót chuột kính giới hạn từ 1337GEAR.',
      detailSpecs: [
        { label: 'Chất liệu', value: 'Kính cường lực' },
        { label: 'Viền kính', value: 'Bo tròn 2.5D' }
      ],
      keyMetrics: [
        { value: 'Glass', label: 'Kính cường lực' },
        { value: '2.5D', label: 'Bo viền êm tay' }
      ],
      relatedIds: ['mv-01', 'bc-03', 'mouse-09', 'mouse-04']
    },
    {
      id: 'mv-04',
      category: 'mousepad',
      categoryName: 'Lót Chuột',
      categoryUrl: 'mousepadcategory.html',
      padType: 'cloth',
      speedType: 'speed',
      name: 'Razer Gigantus V2 Pro L Speed',
      brand: 'Razer',
      subtitle: 'Lót chuột vải tốc độ cao cho game thủ FPS',
      price: 1290000,
      oldPrice: null,
      rating: '4.8',
      reviewCount: 16,
      isNew: true,
      badge: 'Mới',
      badgeType: 'new',
      specBadge: 'Speed · Size L',
      specs: ['Vải dệt siêu mịn', 'Size L', 'Đế cao su chống trượt'],
      stock: 15,
      status: 'Sẵn hàng',
      image: 'product/Mouse pad/Razer/gigantus v2 pro/razer-gigantus-v2-pro-l-speed-lot-chu-t-ch-i-game-fps-1231407725.webp',
      colors: [
        {
          label: 'Đen',
          hex: '#111827',
          img: 'product/Mouse pad/Razer/gigantus v2 pro/razer-gigantus-v2-pro-l-speed-lot-chu-t-ch-i-game-fps-1231407725.webp'
        }
      ],
      gallery: [
        'product/Mouse pad/Razer/gigantus v2 pro/razer-gigantus-v2-pro-l-speed-lot-chu-t-ch-i-game-fps-1231407725.webp'
      ],
      highlights: [
        'Bề mặt dệt micro-weave tối ưu tốc độ di chuột nhanh',
        'Đế bọt xốp mật độ cao giữ mặt bàn phẳng và êm ái'
      ],
      tagline: 'Lướt nhanh mượt mà, chuẩn từng pha tracking',
      taglineDesc: 'Razer Gigantus V2 Pro L Speed dành cho game thủ thích tốc độ lướt cao.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Razer' },
        { label: 'Kích thước', value: 'Size L' }
      ],
      keyMetrics: [
        { value: 'Speed', label: 'Lướt chuột nhanh' },
        { value: 'Size L', label: 'Không gian rộng' }
      ],
      relatedIds: ['mouse-02', 'bc-01', 'bc-03', 'bc-04']
    },
    {
      id: 'pk-01',
      category: 'accessories',
      categoryName: 'Phụ Kiện Chuột',
      categoryUrl: 'mouseAccessorycategory.html',
      accessoryType: 'griptape',
      name: 'Corepad Soft Grips',
      brand: 'Corepad',
      subtitle: 'Miếng dán chống trượt chuột siêu bám tay cho Logitech G Pro X',
      price: 242000,
      oldPrice: null,
      rating: '4.9',
      reviewCount: 31,
      isNew: false,
      badge: null,
      badgeType: null,
      specBadge: 'Grip Tape',
      specs: ['Bám tay', 'Cắt sẵn CNC', 'Keo 3M không để lại vết'],
      stock: 30,
      status: 'Sẵn hàng',
      image: 'product/Mouse accessories/spl2/corepad-soft-grips-logitech-g-pro-x2-superstrike-pro-x-superlight-2-pro-x-superlight-1-1224157676.webp',
      colors: [
        {
          label: 'Đen',
          hex: '#111827',
          img: 'product/Mouse accessories/spl2/corepad-soft-grips-logitech-g-pro-x2-superstrike-pro-x-superlight-2-pro-x-superlight-1-1224157676.webp'
        }
      ],
      gallery: [
        'product/Mouse accessories/spl2/corepad-soft-grips-logitech-g-pro-x2-superstrike-pro-x-superlight-2-pro-x-superlight-1-1224157676.webp',
        'product/Mouse accessories/spl2/corepad-soft-grips-logitech-g-pro-x2-superstrike-pro-x-superlight-2-pro-x-superlight-1-1224157677.webp',
        'product/Mouse accessories/spl2/corepad-soft-grips-logitech-g-pro-x2-superstrike-pro-x-superlight-2-pro-x-superlight-1-1224157679.webp'
      ],
      highlights: [
        'Chất liệu cao su mềm chống trượt hiệu quả ngay cả khi ra mồ hôi tay',
        'Cắt sẵn chính xác theo form Logitech G Pro X Superlight 1 & 2'
      ],
      tagline: 'Cầm chắc tay hơn trong mọi pha giao tranh',
      taglineDesc: 'Corepad Soft Grips giúp tăng độ bám và bảo vệ lớp phủ chuột khỏi mồ hôi.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Corepad (Đức)' },
        { label: 'Tương thích', value: 'G Pro X Superlight 1 / 2' }
      ],
      keyMetrics: [
        { value: '3M', label: 'Keo dán sạch sẽ' },
        { value: 'CNC', label: 'Cắt sẵn vừa khít' }
      ],
      relatedIds: ['pk-02', 'pk-03', 'mouse-01', 'mouse-02']
    },
    {
      id: 'kb-01',
      category: 'keyboard',
      categoryName: 'Bàn Phím',
      categoryUrl: 'keyboardcategory.html',
      name: 'MelGeek MADE68 Pro+ 8K',
      brand: 'MelGeek',
      subtitle: 'Bàn phím cơ Hall Effect Rapid Trigger 0.01mm, Polling Rate 8000Hz',
      layout: '65%',
      switchType: 'he',
      connection: 'wired-8k',
      price: 3890000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 28,
      isNew: true,
      badge: 'Hot',
      badgeType: 'new',
      specBadge: '68 phím · 8K',
      specs: ['Hall Effect', 'Layout 65%', 'Rapid Trigger 0.01mm'],
      stock: 12,
      status: 'Sẵn hàng',
      image: 'product/Keyboard/Melgeek/made 68 pro plus/melgeek-made68-pro-plus-8k-ban-phim-he-h-tr-rapid-trigger-1195493323.webp',
      colors: [
        {
          label: 'Tiêu chuẩn',
          hex: '#7c3aed',
          img: 'product/Keyboard/Melgeek/made 68 pro plus/melgeek-made68-pro-plus-8k-ban-phim-he-h-tr-rapid-trigger-1195493323.webp'
        }
      ],
      gallery: [
        'product/Keyboard/Melgeek/made 68 pro plus/melgeek-made68-pro-plus-8k-ban-phim-he-h-tr-rapid-trigger-1195493323.webp'
      ],
      highlights: [
        'Công nghệ Hall Effect hỗ trợ Rapid Trigger tùy chỉnh sâu tới 0.01mm, Zero Dead Zone',
        'Polling Rate 8000Hz và Scan Rate 16000Hz cho độ trễ chỉ 0.125ms',
        'Hỗ trợ Snap Tap, SOCD, DKS và Single-key Reverse Stop tối ưu game FPS',
        'Plate FR4 mạ vàng kết hợp 4 lớp tiêu âm và đèn LED RGB sáng hơn 65%'
      ],
      tagline: 'Tốc độ 8K và độ chính xác 0.01mm cho đấu trường FPS',
      taglineDesc: 'MelGeek MADE68 Pro+ 8K nâng cấp toàn diện từ plate FR4 mạ vàng đến hệ thống LED RGB rực rỡ, cùng phần mềm MelGeek HIVE trực quan.',
      detailSpecs: [
        { label: 'Layout', value: '65% (68 phím)' },
        { label: 'Switch', value: 'Magnetic Hall Effect (Hot-swap)' },
        { label: 'Polling / Scan Rate', value: '8000Hz / 16000Hz (0.125ms)' },
        { label: 'Rapid Trigger', value: '0.01mm – 4.0mm (Zero Dead Zone)' },
        { label: 'Plate & Tiêu âm', value: 'FR4 mạ vàng · 4 lớp foam tiêu âm' },
        { label: 'Kết nối', value: 'Có dây USB Type-C' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '0.01mm', label: 'Độ nhạy Rapid Trigger' },
        { value: '8000Hz', label: 'Polling Rate thực' },
        { value: '0.125ms', label: 'Độ trễ siêu thấp' }
      ],
      featureBlocks: [
        {
          title: 'Rapid Trigger 0.01mm & Snap Tap chuyên nghiệp',
          desc: 'Kích hoạt và reset phím tức thì ngay khi nhấc nhẹ ngón tay, giúp thực hiện những pha counter-strafe chuẩn xác trong Valorant và CS2.',
          image: 'product/Keyboard/Melgeek/made 68 pro plus/melgeek-made68-pro-plus-8k-ban-phim-he-h-tr-rapid-trigger-1195493323.webp'
        }
      ],
      relatedIds: ['kb-02', 'kb-04', 'kb-03', 'kb-acc-01']
    },
    {
      id: 'kb-02',
      category: 'keyboard',
      categoryName: 'Bàn Phím',
      categoryUrl: 'keyboardcategory.html',
      name: 'MelGeek MADE68 Ultra V2',
      brand: 'MelGeek',
      subtitle: 'Bàn phím HE cao cấp vỏ nhôm CNC, ốp Carbon, 360° RGB & Polling 8K',
      layout: '65%',
      switchType: 'he',
      connection: 'wired-8k',
      price: 5890000,
      oldPrice: 6990000,
      rating: '5.0',
      reviewCount: 16,
      isNew: true,
      badge: '-16%',
      badgeType: 'sale',
      specBadge: 'Nhôm CNC · 8K',
      specs: ['Nhôm CNC 6063', 'Layout 65%', 'AI Hive 2.0'],
      stock: 6,
      status: 'Sẵn hàng',
      image: 'product/Keyboard/Melgeek/made 68 ultra v2/melgeek-made68-ultra-v2-ban-phim-he-case-nhom-kem-rapid-trigger-va-polling-8k-1234608563.webp',
      colors: [
        {
          label: 'Phiên bản 1',
          hex: '#1e293b',
          img: 'product/Keyboard/Melgeek/made 68 ultra v2/melgeek-made68-ultra-v2-ban-phim-he-case-nhom-kem-rapid-trigger-va-polling-8k-1234608563.webp'
        },
        {
          label: 'Phiên bản 2',
          hex: '#64748b',
          img: 'product/Keyboard/Melgeek/made 68 ultra v2/melgeek-made68-ultra-v2-ban-phim-he-case-nhom-kem-rapid-trigger-va-polling-8k-1234608565.webp'
        }
      ],
      gallery: [
        'product/Keyboard/Melgeek/made 68 ultra v2/melgeek-made68-ultra-v2-ban-phim-he-case-nhom-kem-rapid-trigger-va-polling-8k-1234608563.webp',
        'product/Keyboard/Melgeek/made 68 ultra v2/melgeek-made68-ultra-v2-ban-phim-he-case-nhom-kem-rapid-trigger-va-polling-8k-1234608565.webp'
      ],
      highlights: [
        'Vỏ nhôm CNC 6063 nguyên khối kết hợp tấm ốp hông Forged Carbon siêu sang',
        'Thanh đèn LED RGB 360° Panoramic Light Bar hỗ trợ đồng bộ game qua AI Hive 2.0',
        'Kiến trúc Multi-MCU phân tán, Polling Rate 8000Hz và Rapid Trigger 0.01mm',
        'Cấu trúc Gasket Mount cùng 6 lớp foam tiêu âm cho âm thanh gõ chắc gọn'
      ],
      tagline: 'Đỉnh cao bàn phím Hall Effect vỏ nhôm CNC',
      taglineDesc: 'MADE68 Ultra V2 kết hợp hiệu năng thi đấu Esports 8000Hz với thiết kế cơ khí cao cấp, keycap PBT Doubleshot và switch từ tính TTC KOM / Flip King.',
      detailSpecs: [
        { label: 'Layout', value: '65% (68 phím)' },
        { label: 'Chất liệu vỏ', value: 'Nhôm CNC 6063 + Forged Carbon' },
        { label: 'Switch', value: 'TTC KOM / Flip King Magnetic (HE)' },
        { label: 'Polling Rate', value: '8000Hz (0.125ms) · Multi-MCU' },
        { label: 'Keycap', value: 'PBT Doubleshot' },
        { label: 'Trọng lượng', value: '~1.050g' },
        { label: 'Bảo hành', value: '24 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: 'CNC 6063', label: 'Vỏ nhôm nguyên khối' },
        { value: '0.01mm', label: 'Rapid Trigger siêu nhạy' },
        { value: '8000Hz', label: 'Multi-MCU 8K' }
      ],
      featureBlocks: [
        {
          title: 'Vỏ nhôm CNC & LED RGB 360° Panoramic',
          desc: 'Thiết kế công nghiệp sắc sảo với khung nhôm 6063, tấm carbon và dải đèn LED bao quanh đồng bộ theo sự kiện trong game.',
          image: 'product/Keyboard/Melgeek/made 68 ultra v2/melgeek-made68-ultra-v2-ban-phim-he-case-nhom-kem-rapid-trigger-va-polling-8k-1234608563.webp'
        },
        {
          title: 'Cấu trúc Gasket Mount 6 lớp tiêu âm',
          desc: 'Loại bỏ hoàn toàn tiếng vọng kim loại, mang lại cảm giác gõ đầm chắc và âm thanh tinh tế.',
          image: 'product/Keyboard/Melgeek/made 68 ultra v2/melgeek-made68-ultra-v2-ban-phim-he-case-nhom-kem-rapid-trigger-va-polling-8k-1234608565.webp'
        }
      ],
      relatedIds: ['kb-01', 'kb-04', 'kb-03', 'kb-acc-02']
    },
    {
      id: 'kb-03',
      category: 'keyboard',
      categoryName: 'Bàn Phím',
      categoryUrl: 'keyboardcategory.html',
      name: 'MelGeek O2 Low-Profile',
      brand: 'MelGeek',
      subtitle: 'Bàn phím cơ Low-Profile Tri-Mode vỏ trong suốt tối giản, hỗ trợ Mac & Win',
      layout: '75%',
      switchType: 'mechanical',
      connection: 'tri-mode',
      price: 3790000,
      oldPrice: null,
      rating: '4.9',
      reviewCount: 21,
      isNew: true,
      badge: 'Mới',
      badgeType: 'new',
      specBadge: '75% · Tri-mode',
      specs: ['Low-Profile', 'Layout 75%', 'Tri-Mode'],
      stock: 10,
      status: 'Sẵn hàng',
      image: 'product/Keyboard/Melgeek/O2/melgeek-o2-ban-phim-low-profile-tri-mode-trong-su-t-1256061288.webp',
      colors: [
        {
          label: 'Trong suốt',
          hex: '#e2e8f0',
          img: 'product/Keyboard/Melgeek/O2/melgeek-o2-ban-phim-low-profile-tri-mode-trong-su-t-1256061288.webp'
        }
      ],
      gallery: [
        'product/Keyboard/Melgeek/O2/melgeek-o2-ban-phim-low-profile-tri-mode-trong-su-t-1256061288.webp'
      ],
      highlights: [
        'Thiết kế siêu mỏng Low-Profile kết hợp khung nhôm và nhựa PC trong suốt tinh tế',
        '3 chế độ kết nối Tri-Mode: USB Type-C, Wireless 2.4GHz và Bluetooth đa thiết bị',
        'Switch cơ Kailh Sunshine Linear kết hợp Gasket Mount và foam Poron cực êm',
        'Chân đế nam châm tháo rời 2 góc nghiêng (3.5° / 5°), tối ưu cho cả macOS và Windows'
      ],
      tagline: 'Siêu mỏng trong suốt, mượt mà từng cú chạm',
      taglineDesc: 'MelGeek O2 mang ngôn ngữ thiết kế tối giản hiện đại, trọng lượng nhẹ 650g dễ dàng mang theo làm việc và giải trí mọi nơi.',
      detailSpecs: [
        { label: 'Layout', value: '75% (83 phím)' },
        { label: 'Switch', value: 'Kailh Sunshine Linear (Low-Profile)' },
        { label: 'Kết nối', value: 'Tri-Mode (2.4GHz / Bluetooth / USB-C)' },
        { label: 'Keycap', value: 'PBT chống bám mồ hôi' },
        { label: 'Trọng lượng', value: '650g' },
        { label: 'Tương thích', value: 'macOS / Windows / Linux' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '650g', label: 'Siêu mỏng nhẹ' },
        { value: 'Tri-Mode', label: 'Kết nối 3 chế độ' },
        { value: '83 phím', label: 'Layout 75% gọn gàng' }
      ],
      featureBlocks: [
        {
          title: 'Vỏ Polycarbonate trong suốt & Khung nhôm cao cấp',
          desc: 'Độ truyền sáng cao tôn lên dải LED RGB tinh tế, phù hợp hoàn hảo cho góc setup tối giản.',
          image: 'product/Keyboard/Melgeek/O2/melgeek-o2-ban-phim-low-profile-tri-mode-trong-su-t-1256061288.webp'
        }
      ],
      relatedIds: ['kb-01', 'kb-02', 'kb-04', 'kb-acc-02']
    },
    {
      id: 'kb-04',
      category: 'keyboard',
      categoryName: 'Bàn Phím',
      categoryUrl: 'keyboardcategory.html',
      name: 'MelGeek REAL67',
      brand: 'MelGeek',
      subtitle: 'Bàn phím Hall Effect 67 phím có cụm điều hướng, Rapid Trigger & 8K Polling',
      layout: '65%',
      switchType: 'he',
      connection: 'wired-8k',
      price: 3190000,
      oldPrice: 3450000,
      rating: '4.9',
      reviewCount: 34,
      isNew: false,
      badge: '-8%',
      badgeType: 'sale',
      specBadge: '67 phím · 8K',
      specs: ['Hall Effect', 'Layout 65%', '16K Scan Rate'],
      stock: 14,
      status: 'Sẵn hàng',
      image: 'product/Keyboard/Melgeek/real 67/ban-phim-he-melgeek-real67-h-tr-rapid-trigger-1170307920.webp',
      colors: [
        {
          label: 'Tiêu chuẩn',
          hex: '#334155',
          img: 'product/Keyboard/Melgeek/real 67/ban-phim-he-melgeek-real67-h-tr-rapid-trigger-1170307920.webp'
        }
      ],
      gallery: [
        'product/Keyboard/Melgeek/real 67/ban-phim-he-melgeek-real67-h-tr-rapid-trigger-1170307920.webp'
      ],
      highlights: [
        'Layout 67 phím nhỏ gọn nhưng vẫn giữ cụm phím mũi tên độc lập tiện dụng',
        'Polling Rate 8K và Scan Rate 16K với độ trễ chỉ 0.125ms',
        'Hỗ trợ Rapid Trigger, Snap Tap, 4-in-1 Keystroke tùy biến qua MelGeek Hive',
        'Side plate tháo rời phong cách DIY cùng hot-swap switch nam châm TTC'
      ],
      tagline: 'Hiệu năng Hall Effect 8K trong tầm giá dễ tiếp cận',
      taglineDesc: 'MelGeek REAL67 mang lại tốc độ phản hồi tức thì của switch từ tính cùng khả năng cá nhân hóa side panel độc đáo.',
      detailSpecs: [
        { label: 'Layout', value: '65% (67 phím)' },
        { label: 'Switch', value: 'TTC Tai E / Sacred Heart KOM (HE)' },
        { label: 'Polling / Scan Rate', value: '8000Hz / 16000Hz (0.125ms)' },
        { label: 'Keycap', value: 'Cherry Profile PBT Doubleshot / PC' },
        { label: 'Trọng lượng', value: '~940g' },
        { label: 'Kết nối', value: 'Có dây USB Type-C' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '16K', label: 'Scan Rate siêu nhanh' },
        { value: '0.125ms', label: 'Độ trễ phản hồi' },
        { value: '67 phím', label: 'Gọn nhẹ đủ mũi tên' }
      ],
      featureBlocks: [
        {
          title: 'Hot-swap Magnetic Switch & Rapid Trigger',
          desc: 'Tùy chỉnh điểm nhận phím linh hoạt trên từng phím qua web app MelGeek Hive mà không cần cài đặt phần mềm nặng máy.',
          image: 'product/Keyboard/Melgeek/real 67/ban-phim-he-melgeek-real67-h-tr-rapid-trigger-1170307920.webp'
        }
      ],
      relatedIds: ['kb-01', 'kb-02', 'kb-03', 'kb-acc-01']
    },
    {
      id: 'kb-acc-01',
      category: 'keyboard-accessory',
      categoryName: 'Phụ Kiện Phím',
      categoryUrl: 'keyboardAccessorycategory.html',
      accessoryType: 'keycap',
      name: 'Glorious GPBT Pink Grapefruit',
      brand: 'Glorious',
      subtitle: 'Bộ keycap PBT Dye-Sub 143 phím tông hồng bưởi nổi bật',
      price: 890000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 15,
      isNew: false,
      badge: null,
      badgeType: null,
      specBadge: '143 phím',
      specs: ['Nhựa PBT', 'Cherry Profile', '143 phím'],
      stock: 18,
      status: 'Sẵn hàng',
      image: 'product/Keyboard accessories/Keycap/Glorious/Glorious GPBT Pink Grapefruit/b-keycap-glorious-gpbt-pink-grapefruit-143-phim-37337293619445.avif',
      colors: [
        {
          label: 'Pink Grapefruit',
          hex: '#fb7185',
          img: 'product/Keyboard accessories/Keycap/Glorious/Glorious GPBT Pink Grapefruit/b-keycap-glorious-gpbt-pink-grapefruit-143-phim-37337293619445.avif'
        }
      ],
      gallery: [
        'product/Keyboard accessories/Keycap/Glorious/Glorious GPBT Pink Grapefruit/b-keycap-glorious-gpbt-pink-grapefruit-143-phim-37337293619445.avif',
        'product/Keyboard accessories/Keycap/Glorious/Glorious GPBT Pink Grapefruit/b-keycap-glorious-gpbt-pink-grapefruit-143-phim-37337293652213.avif',
        'product/Keyboard accessories/Keycap/Glorious/Glorious GPBT Pink Grapefruit/b-keycap-glorious-gpbt-pink-grapefruit-143-phim-37337293848821.avif'
      ],
      highlights: [
        'Chất liệu nhựa PBT dày dặn chống bóng, bền màu theo thời gian',
        'Đầy đủ 143 phím tương thích hầu hết các layout 60%, 65%, 75%, TKL và Fullsize'
      ],
      tagline: 'Làm mới góc setup với sắc hồng cá tính',
      taglineDesc: 'Bộ keycap Glorious GPBT mang lại cảm giác gõ đầm tay và âm thanh trầm ấm hơn.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Glorious' },
        { label: 'Số lượng phím', value: '143 phím' },
        { label: 'Chất liệu', value: 'PBT Dye-Sub' }
      ],
      keyMetrics: [
        { value: '143', label: 'Phím đầy đủ layout' },
        { value: 'PBT', label: 'Chống bóng dầu' }
      ],
      relatedIds: ['kb-01', 'kb-04', 'kb-acc-02']
    },
    {
      id: 'kb-acc-02',
      category: 'keyboard-accessory',
      categoryName: 'Phụ Kiện Phím',
      categoryUrl: 'keyboardAccessorycategory.html',
      accessoryType: 'bag',
      name: 'Túi đựng bàn phím cơ PCX',
      brand: 'Phong Cách Xanh',
      subtitle: 'Túi chống sốc chuyên dụng cho bàn phím cơ layout 65% – 75%',
      price: 350000,
      oldPrice: null,
      rating: '4.9',
      reviewCount: 42,
      isNew: false,
      badge: null,
      badgeType: null,
      specBadge: 'Chống sốc',
      specs: ['Vải EVA cứng', 'Ngăn đựng cáp', 'Gọn nhẹ'],
      stock: 25,
      status: 'Sẵn hàng',
      image: 'product/Keyboard accessories/Túi đựng/Phong Cách Xanh PCX/tui-d-ng-ban-phim-c-pcx-den-xam-1159774042.avif',
      colors: [
        {
          label: 'Đen Xám',
          hex: '#374151',
          img: 'product/Keyboard accessories/Túi đựng/Phong Cách Xanh PCX/tui-d-ng-ban-phim-c-pcx-den-xam-1159774042.avif'
        }
      ],
      gallery: [
        'product/Keyboard accessories/Túi đựng/Phong Cách Xanh PCX/tui-d-ng-ban-phim-c-pcx-den-xam-1159774042.avif',
        'product/Keyboard accessories/Túi đựng/Phong Cách Xanh PCX/tui-d-ng-ban-phim-c-pcx-den-xam-1159774045.avif',
        'product/Keyboard accessories/Túi đựng/Phong Cách Xanh PCX/tui-d-ng-ban-phim-c-pcx-den-xam-1159774047.avif'
      ],
      highlights: [
        'Lớp vỏ cứng cáp bảo vệ bàn phím an toàn khi di chuyển',
        'Trang bị ngăn lưới bên trong đựng dây cáp và dongle tiện lợi'
      ],
      tagline: 'Bảo vệ bàn phím yêu thích trên mọi hành trình',
      taglineDesc: 'Thiết kế vừa vặn cho các mẫu bàn phím 65% và 75% như MelGeek MADE68, REAL67 hay O2.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Phong Cách Xanh' },
        { label: 'Tương thích', value: 'Bàn phím 60% / 65% / 75%' }
      ],
      keyMetrics: [
        { value: 'EVA', label: 'Chống sốc tối ưu' },
        { value: '65-75%', label: 'Tương thích đa dạng' }
      ],
      relatedIds: ['kb-01', 'kb-03', 'kb-acc-01']
    },
    {
      id: 'mv-05',
      category: 'mousepad',
      categoryName: 'Lót Chuột Kính',
      categoryUrl: 'mousepadcategory.html',
      padType: 'glass',
      speedType: 'speed',
      name: 'ESPTiger Orchid Glass Mousepad',
      brand: 'ESPTiger',
      subtitle: 'Lót chuột kính cường lực Micro-Etched siêu mỏng 1.7mm kèm hộp Briefcase',
      price: 3090000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 11,
      isNew: true,
      badge: 'Mới',
      badgeType: 'new',
      specBadge: 'Glass · 1.7mm',
      specs: ['Micro-Etched', '490x420mm', 'Đế Silicone'],
      stock: 6,
      status: 'Sẵn hàng',
      image: 'product/Mouse pad/Glass mousepad/ESPTiger Orchid/esptiger-orchid-lot-chu-t-kinh-c-ng-l-c-1258208774.avif',
      colors: [
        {
          label: 'Orchid',
          hex: '#a855f7',
          img: 'product/Mouse pad/Glass mousepad/ESPTiger Orchid/esptiger-orchid-lot-chu-t-kinh-c-ng-l-c-1258208774.avif'
        }
      ],
      gallery: [
        'product/Mouse pad/Glass mousepad/ESPTiger Orchid/esptiger-orchid-lot-chu-t-kinh-c-ng-l-c-1258208774.avif',
        'product/Mouse pad/Glass mousepad/ESPTiger Orchid/esptiger-orchid-lot-chu-t-kinh-c-ng-l-c-1258208775.avif',
        'product/Mouse pad/Glass mousepad/ESPTiger Orchid/esptiger-orchid-lot-chu-t-kinh-c-ng-l-c-1258208777.avif',
        'product/Mouse pad/Glass mousepad/ESPTiger Orchid/esptiger-orchid-lot-chu-t-kinh-c-ng-l-c-1258208778.avif'
      ],
      highlights: [
        'Bề mặt kính cường lực 1mm xử lý vi cấu trúc Micro-Etched cho tracking siêu mượt',
        'Tổng độ dày chỉ 1.7mm với cạnh bo tròn 2.5D CNC không gây cấn cổ tay',
        'Đế silicone đúc nguyên khối bám dính tuyệt đối trên mọi mặt bàn',
        'Tặng kèm vali đựng Briefcase, 8 loại feet chuột trải nghiệm và tấm Acrylic Art'
      ],
      tagline: 'Siêu mỏng 1.7mm, lướt mượt không ma sát tĩnh',
      taglineDesc: 'ESPTiger Orchid là mẫu lót chuột kính cao cấp tối ưu cho những pha flick, tracking và micro-adjust chuẩn xác.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'ESPTiger' },
        { label: 'Kích thước', value: '490 x 420 mm' },
        { label: 'Độ dày', value: '1.7mm (Kính 1mm + Đế Silicone)' },
        { label: 'Bề mặt', value: 'Kính cường lực Micro-Etched' },
        { label: 'Viền kính', value: 'Bo tròn 2.5D CNC' }
      ],
      keyMetrics: [
        { value: '1.7mm', label: 'Độ dày siêu mỏng' },
        { value: '490x420', label: 'Size gaming chuẩn' },
        { value: '8 bộ', label: 'Feet tặng kèm' }
      ],
      relatedIds: ['mv-01', 'mv-02', 'bc-03', 'mouse-01']
    },
    {
      id: 'pk-02',
      category: 'accessories',
      categoryName: 'Phụ Kiện Chuột',
      categoryUrl: 'mouseAccessorycategory.html',
      accessoryType: 'feet',
      name: 'Corepad Skatez Ctrl GPX',
      brand: 'Corepad',
      subtitle: 'Feet chuột PTFE thiên hướng Control cho Logitech G Pro X Superlight (2 bộ)',
      price: 250000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 22,
      isNew: false,
      badge: null,
      badgeType: null,
      specBadge: 'Control · 2 bộ',
      specs: ['PTFE Control', 'Bo cạnh tròn', 'Tặng 2 bộ'],
      stock: 25,
      status: 'Sẵn hàng',
      image: 'product/Mouse accessories/spl1/2-b-feet-chu-t-ptfe-corepad-skatez-ctrl-logitech-g-pro-x-superlight-wireless-38178851225845.webp',
      colors: [
        {
          label: 'Trắng PTFE',
          hex: '#f8fafc',
          img: 'product/Mouse accessories/spl1/2-b-feet-chu-t-ptfe-corepad-skatez-ctrl-logitech-g-pro-x-superlight-wireless-38178851225845.webp'
        }
      ],
      gallery: [
        'product/Mouse accessories/spl1/2-b-feet-chu-t-ptfe-corepad-skatez-ctrl-logitech-g-pro-x-superlight-wireless-38178851225845.webp'
      ],
      highlights: [
        'Chất liệu PTFE xử lý nhiệt giúp tăng độ kiểm soát và lực dừng (Stopping Power)',
        'Mép feet bo tròn hạn chế cào xước bề mặt lót chuột vải',
        'Đóng gói 2 bộ trong 1 hộp kèm khăn lau cồn vệ sinh đáy chuột'
      ],
      tagline: 'Kiểm soát chuẩn xác từng pha kê tâm',
      taglineDesc: 'Lựa chọn nâng cấp feet chuột hàng đầu cho người dùng Logitech G Pro X Superlight.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Corepad (Đức)' },
        { label: 'Tương thích', value: 'Logitech G Pro X Superlight' },
        { label: 'Số lượng', value: '2 bộ / hộp' }
      ],
      keyMetrics: [
        { value: 'Control', label: 'Thiên kiểm soát' },
        { value: '2 bộ', label: 'Trong 1 hộp' }
      ],
      relatedIds: ['pk-01', 'pk-03', 'pk-04', 'bc-03']
    },
    {
      id: 'pk-03',
      category: 'accessories',
      categoryName: 'Phụ Kiện Chuột',
      categoryUrl: 'mouseAccessorycategory.html',
      accessoryType: 'feet',
      name: 'Corepad Skatez Pro GPX2',
      brand: 'Corepad',
      subtitle: 'Feet chuột PTFE nguyên chất mượt mà cho GPX2 & Superstrike (2 bộ)',
      price: 260000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 19,
      isNew: false,
      badge: 'Best Seller',
      badgeType: 'new',
      specBadge: 'Pro · Speed',
      specs: ['100% PTFE', 'Lướt mượt', '2 bộ / hộp'],
      stock: 20,
      status: 'Sẵn hàng',
      image: 'product/Mouse accessories/spstr/corepad-skatez-pro-logitech-g-pro-x2-superstrike-pro-x-superlight-2-wireless-2-b-1224157680.webp',
      colors: [
        {
          label: 'Trắng PTFE',
          hex: '#f8fafc',
          img: 'product/Mouse accessories/spstr/corepad-skatez-pro-logitech-g-pro-x2-superstrike-pro-x-superlight-2-wireless-2-b-1224157680.webp'
        }
      ],
      gallery: [
        'product/Mouse accessories/spstr/corepad-skatez-pro-logitech-g-pro-x2-superstrike-pro-x-superlight-2-wireless-2-b-1224157680.webp'
      ],
      highlights: [
        '100% PTFE nguyên chất không pha tạp mang lại cảm giác lướt mượt mà ổn định',
        'Tương thích Logitech G Pro X Superlight 2 và Pro X2 Superstrike'
      ],
      tagline: 'Nâng cấp độ mượt tức thì cho chuột thi đấu',
      taglineDesc: 'Thay thế feet zin mỏng manh bằng Corepad Skatez Pro chuẩn Đức.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Corepad (Đức)' },
        { label: 'Tương thích', value: 'G Pro X Superlight 2 / Superstrike' },
        { label: 'Số lượng', value: '2 bộ / hộp' }
      ],
      keyMetrics: [
        { value: '100%', label: 'PTFE nguyên chất' },
        { value: '2 bộ', label: 'Trong 1 hộp' }
      ],
      relatedIds: ['pk-01', 'pk-02', 'pk-04', 'mouse-02']
    },
    {
      id: 'pk-04',
      category: 'accessories',
      categoryName: 'Phụ Kiện Chuột',
      categoryUrl: 'mouseAccessorycategory.html',
      accessoryType: 'feet',
      name: 'Corepad Skatez Ctrl GPX2',
      brand: 'Corepad',
      subtitle: 'Feet chuột kiểm soát độ chính xác cao cho GPX2 & Superstrike (2 bộ)',
      price: 260000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 15,
      isNew: false,
      badge: null,
      badgeType: null,
      specBadge: 'Control · GPX2',
      specs: ['PTFE Control', 'Chính xác cao', '2 bộ / hộp'],
      stock: 18,
      status: 'Sẵn hàng',
      image: 'product/Mouse accessories/spstr/corepad-skatez-ctrl-logitech-g-pro-x2-superstrike-pro-x-superlight-2-2-b-1224157681.webp',
      colors: [
        {
          label: 'Trắng PTFE',
          hex: '#f8fafc',
          img: 'product/Mouse accessories/spstr/corepad-skatez-ctrl-logitech-g-pro-x2-superstrike-pro-x-superlight-2-2-b-1224157681.webp'
        }
      ],
      gallery: [
        'product/Mouse accessories/spstr/corepad-skatez-ctrl-logitech-g-pro-x2-superstrike-pro-x-superlight-2-2-b-1224157681.webp'
      ],
      highlights: [
        'Giảm độ trơn trượt quá mức trên lót chuột tốc độ cao, giúp dừng tâm chắc chắn',
        'Cắt CNC chuẩn xác theo khuôn đáy chuột GPX2 & Pro X2 Superstrike'
      ],
      tagline: 'Tăng lực hãm, giữ tâm ổn định hơn',
      taglineDesc: 'Phiên bản Ctrl của Corepad giúp bạn kiểm soát chuột dễ dàng trong các pha bắn tầm xa.',
      detailSpecs: [
        { label: 'Thương hiệu', value: 'Corepad (Đức)' },
        { label: 'Tương thích', value: 'G Pro X Superlight 2 / Superstrike' },
        { label: 'Số lượng', value: '2 bộ / hộp' }
      ],
      keyMetrics: [
        { value: 'Control', label: 'Tối ưu lực dừng' },
        { value: '2 bộ', label: 'Trong 1 hộp' }
      ],
      relatedIds: ['pk-03', 'pk-01', 'pk-02', 'bc-04']
    },
    {
      id: 'hs-01',
      category: 'headset',
      categoryName: 'Tai Nghe',
      categoryUrl: 'headphonescategory.html',
      formType: 'over-ear',
      connection: 'wired',
      name: 'HyperX Cloud III',
      brand: 'HyperX',
      subtitle: 'Tai nghe chụp tai gaming có dây Driver 53mm, DTS Spatial Audio & Mic khử ồn',
      price: 1990000,
      oldPrice: 2440000,
      rating: '4.9',
      reviewCount: 47,
      isNew: false,
      badge: '-18%',
      badgeType: 'sale',
      specBadge: 'Over-Ear · 53mm',
      specs: ['Driver 53mm', 'DTS Spatial Audio', '3.5mm / USB-C'],
      stock: 16,
      status: 'Sẵn hàng',
      image: 'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1201660522.avif',
      colors: [
        {
          label: 'Đen Đỏ',
          hex: '#dc2626',
          img: 'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1201660522.avif'
        },
        {
          label: 'Đen',
          hex: '#111827',
          img: 'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1229634656.avif'
        }
      ],
      gallery: [
        'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1201660522.avif',
        'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1201660523.avif',
        'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1201660525.avif',
        'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1201660526.avif',
        'product/headphone/HyperX/HyperX Cloud III/hyperx-cloud-iii-1229634656.avif'
      ],
      highlights: [
        'Driver 53mm đặt góc nghiêng tái tạo âm trường rộng và định vị tiếng bước chân chuẩn xác',
        'Đệm tai mút hoạt tính HyperX Signature Comfort đeo êm ái suốt nhiều giờ',
        'Micro 10mm khử ồn kèm đèn LED báo trạng thái mute trên thân mic',
        'Hỗ trợ jack 3.5mm cùng đầu chuyển USB-C và USB-A đa nền tảng'
      ],
      tagline: 'Di sản thoải mái và âm thanh chiến thuật từ HyperX',
      taglineDesc: 'HyperX Cloud III nâng cấp toàn diện từ driver 53mm đến micro khử ồn 10mm và công nghệ DTS Headphone:X Spatial Audio.',
      detailSpecs: [
        { label: 'Kiểu dáng', value: 'Chụp tai (Over-Ear)' },
        { label: 'Driver', value: '53mm Neodymium đặt góc nghiêng' },
        { label: 'Âm thanh vòm', value: 'DTS Headphone:X Spatial Audio' },
        { label: 'Kết nối', value: '3.5mm / USB-C / USB-A' },
        { label: 'Bảo hành', value: '24 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '53mm', label: 'Driver góc nghiêng' },
        { value: 'DTS:X', label: 'Âm thanh không gian' },
        { value: '10mm', label: 'Mic khử ồn LED' }
      ],
      relatedIds: ['hs-02', 'hs-03', 'hs-04', 'hs-05']
    },
    {
      id: 'hs-02',
      category: 'headset',
      categoryName: 'Tai Nghe',
      categoryUrl: 'headphonescategory.html',
      formType: 'in-ear',
      connection: 'wired',
      name: 'HyperX Cloud Earbuds III',
      brand: 'HyperX',
      subtitle: 'Tai nghe nhét tai gaming Driver 14mm, jack 3.5mm gập 90° & hộp đựng cứng',
      price: 890000,
      oldPrice: null,
      rating: '4.8',
      reviewCount: 29,
      isNew: true,
      badge: 'Mới',
      badgeType: 'new',
      specBadge: 'In-Ear · 14mm',
      specs: ['Driver 14mm', 'Jack 3.5mm 90°', '4 size Eartips'],
      stock: 22,
      status: 'Sẵn hàng',
      image: 'product/headphone/HyperX/HyperX Cloud Earbud III/hyperx-cloud-earbud-iii-tai-nghe-in-ear-jack-3-5mm-1231269439.avif',
      colors: [
        {
          label: 'Đen Đỏ',
          hex: '#dc2626',
          img: 'product/headphone/HyperX/HyperX Cloud Earbud III/hyperx-cloud-earbud-iii-tai-nghe-in-ear-jack-3-5mm-1231269439.avif'
        }
      ],
      gallery: [
        'product/headphone/HyperX/HyperX Cloud Earbud III/hyperx-cloud-earbud-iii-tai-nghe-in-ear-jack-3-5mm-1231269439.avif',
        'product/headphone/HyperX/HyperX Cloud Earbud III/hyperx-cloud-earbud-iii-tai-nghe-in-ear-jack-3-5mm-1231269440.avif',
        'product/headphone/HyperX/HyperX Cloud Earbud III/hyperx-cloud-earbud-iii-tai-nghe-in-ear-jack-3-5mm-1231269441.avif',
        'product/headphone/HyperX/HyperX Cloud Earbud III/hyperx-cloud-earbud-iii-tai-nghe-in-ear-jack-3-5mm-1231269442.avif'
      ],
      highlights: [
        'Driver Dynamic 14mm tinh chỉnh cho game FPS và thiết bị cầm tay',
        'Trọng lượng siêu nhẹ ~21g, đi kèm 4 cặp nút tai silicone (XS–L)',
        'Jack 3.5mm gập góc 90° không vướng tay khi chơi game mobile hoặc handheld',
        'Tích hợp micro đa hướng và phím điều khiển trên dây cùng hộp đựng chống sốc'
      ],
      tagline: 'Nhẹ gọn tối đa, chiến game mọi lúc mọi nơi',
      taglineDesc: 'HyperX Cloud Earbuds III mang lại sự thoải mái vượt trội cho game thủ không thích đeo tai nghe chụp tai nặng đầu.',
      detailSpecs: [
        { label: 'Kiểu dáng', value: 'Nhét tai (In-Ear)' },
        { label: 'Driver', value: '14mm Dynamic' },
        { label: 'Kết nối', value: 'Jack 3.5mm gập 90°' },
        { label: 'Trọng lượng', value: '~21.2g' },
        { label: 'Bảo hành', value: '24 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '14mm', label: 'Driver Dynamic' },
        { value: '21g', label: 'Siêu nhẹ thoải mái' },
        { value: '3.5mm', label: 'Jack gập 90°' }
      ],
      relatedIds: ['hs-01', 'hs-04', 'hs-05', 'hs-03']
    },
    {
      id: 'hs-03',
      category: 'headset',
      categoryName: 'Tai Nghe',
      categoryUrl: 'headphonescategory.html',
      formType: 'over-ear',
      connection: 'wireless',
      name: 'Razer BlackShark V3 X HyperSpeed – Honkai: Star Rail',
      brand: 'Razer',
      subtitle: 'Tai nghe không dây phiên bản Silver Wolf siêu nhẹ 270g, TriForce 50mm & Pin 70h',
      price: 4090000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 18,
      isNew: true,
      badge: 'Limited',
      badgeType: 'new',
      specBadge: '270g · 70h Pin',
      specs: ['TriForce 50mm Gen-2', '3 chế độ kết nối', 'Silver Wolf Edition'],
      stock: 5,
      status: 'Sẵn hàng',
      image: 'product/headphone/Razer/Razer Blackshark V3 X HyperSpeed/razer-blackshark-v3-x-hyperspeed-honkai-star-rail-edition-1267109842.avif',
      colors: [
        {
          label: 'Silver Wolf',
          hex: '#7c3aed',
          img: 'product/headphone/Razer/Razer Blackshark V3 X HyperSpeed/razer-blackshark-v3-x-hyperspeed-honkai-star-rail-edition-1267109842.avif'
        }
      ],
      gallery: [
        'product/headphone/Razer/Razer Blackshark V3 X HyperSpeed/razer-blackshark-v3-x-hyperspeed-honkai-star-rail-edition-1267109842.avif',
        'product/headphone/Razer/Razer Blackshark V3 X HyperSpeed/razer-blackshark-v3-x-hyperspeed-honkai-star-rail-edition-1267109843.avif',
        'product/headphone/Razer/Razer Blackshark V3 X HyperSpeed/razer-blackshark-v3-x-hyperspeed-honkai-star-rail-edition-1267109844.avif',
        'product/headphone/Razer/Razer Blackshark V3 X HyperSpeed/razer-blackshark-v3-x-hyperspeed-honkai-star-rail-edition-1267109845.avif'
      ],
      highlights: [
        'Phiên bản giới hạn hợp tác Honkai: Star Rail chủ đề Silver Wolf với giọng thoại khởi động độc quyền',
        'Driver Razer TriForce 50mm Gen-2 định vị âm thanh chuẩn xác và hỗ trợ 7.1 Surround',
        '3 chế độ kết nối: HyperSpeed Wireless 2.4GHz, Bluetooth 5.3 và cáp USB',
        'Trọng lượng nhẹ chỉ 270g cùng thời lượng pin lên đến 70 giờ'
      ],
      tagline: 'Phiên bản giới hạn Silver Wolf chuẩn Esports',
      taglineDesc: 'Kết hợp thiết kế độc quyền Honkai: Star Rail cùng hiệu năng không dây độ trễ thấp Razer HyperSpeed.',
      detailSpecs: [
        { label: 'Kiểu dáng', value: 'Chụp tai không dây (Over-Ear)' },
        { label: 'Driver', value: 'Razer TriForce 50mm Gen-2' },
        { label: 'Kết nối', value: '2.4GHz HyperSpeed / Bluetooth 5.3 / USB' },
        { label: 'Trọng lượng', value: '270g' },
        { label: 'Thời lượng pin', value: 'Lên đến 70 giờ' },
        { label: 'Bảo hành', value: '24 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '270g', label: 'Siêu nhẹ không dây' },
        { value: '70h', label: 'Pin bền bỉ' },
        { value: '50mm', label: 'TriForce Gen-2' }
      ],
      relatedIds: ['hs-01', 'hs-04', 'hs-05', 'mouse-02']
    },
    {
      id: 'hs-04',
      category: 'headset',
      categoryName: 'Tai Nghe',
      categoryUrl: 'headphonescategory.html',
      formType: 'in-ear',
      connection: 'wired',
      name: 'WLmouse HUAN IEM',
      brand: 'WLmouse',
      subtitle: 'Tai nghe In-Ear 9 Driver Hybrid (1DD + 8BA), khung Magie CNC & Boom Mic ENC',
      price: 4990000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 12,
      isNew: true,
      badge: '9 Drivers',
      badgeType: 'new',
      specBadge: 'IEM · 9 Driver',
      specs: ['1DD + 8BA', 'Khung Magie CNC', 'Web EQ · Boom Mic'],
      stock: 7,
      status: 'Sẵn hàng',
      image: 'product/headphone/WL/Wlmouse HUAN IEM/wlmouse-huan-iem-tai-nghe-in-ear-ch-i-game-co-mic-9-driver-1213248768.avif',
      colors: [
        {
          label: 'Tiêu chuẩn',
          hex: '#334155',
          img: 'product/headphone/WL/Wlmouse HUAN IEM/wlmouse-huan-iem-tai-nghe-in-ear-ch-i-game-co-mic-9-driver-1213248768.avif'
        }
      ],
      gallery: [
        'product/headphone/WL/Wlmouse HUAN IEM/wlmouse-huan-iem-tai-nghe-in-ear-ch-i-game-co-mic-9-driver-1213248768.avif',
        'product/headphone/WL/Wlmouse HUAN IEM/wlmouse-huan-iem-tai-nghe-in-ear-ch-i-game-co-mic-9-driver-1213248769.avif',
        'product/headphone/WL/Wlmouse HUAN IEM/wlmouse-huan-iem-tai-nghe-in-ear-ch-i-game-co-mic-9-driver-1213248770.avif',
        'product/headphone/WL/Wlmouse HUAN IEM/wlmouse-huan-iem-tai-nghe-in-ear-ch-i-game-co-mic-9-driver-1213251568.avif'
      ],
      highlights: [
        'Cấu hình 9 Driver Hybrid (1 Dynamic 8mm + 8 Balanced Armature) tách bạch 3 dải âm',
        'Khung hợp kim Magiê CNC siêu nhẹ kết hợp vật liệu composite khắc laser',
        'Đi kèm 2 dây: cáp 6N OCC analog và cáp USB-C DSP tích hợp DAC + Boom Mic lọc ồn ENC',
        'Hỗ trợ tinh chỉnh EQ cho từng tựa game trực tiếp trên trình duyệt web'
      ],
      tagline: '9 Driver Hybrid cho âm thanh Hi-Fi & Gaming đỉnh cao',
      taglineDesc: 'WLmouse HUAN IEM tái tạo chi tiết từng tiếng bước chân nhỏ nhất đồng thời mang lại chất âm nghe nhạc giàu cảm xúc.',
      detailSpecs: [
        { label: 'Kiểu dáng', value: 'In-Ear Monitor (IEM) 2-pin 0.78mm' },
        { label: 'Cấu hình Driver', value: '9 Drivers (1DD 8mm + 8BA)' },
        { label: 'Trở kháng / Độ nhạy', value: '14Ω / 108dB' },
        { label: 'Kết nối', value: 'Cáp 6N OCC & USB-C DSP (kèm Boom Mic ENC)' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '9 Driver', label: '1DD + 8BA Hybrid' },
        { value: 'Magie CNC', label: 'Vỏ siêu nhẹ' },
        { value: 'Web EQ', label: 'Tùy chỉnh qua DSP' }
      ],
      relatedIds: ['hs-05', 'hs-02', 'hs-01', 'mouse-04']
    },
    {
      id: 'hs-05',
      category: 'headset',
      categoryName: 'Tai Nghe',
      categoryUrl: 'headphonescategory.html',
      formType: 'in-ear',
      connection: 'wired',
      name: 'WLmouse YU 羽 IEM',
      brand: 'WLmouse',
      subtitle: 'Tai nghe In-Ear 4 công nghệ Driver (DD+BA+Planar+Piezo), mic tháo rời & Web EQ',
      price: 3790000,
      oldPrice: null,
      rating: '5.0',
      reviewCount: 15,
      isNew: true,
      badge: '4-Way Hybrid',
      badgeType: 'new',
      specBadge: 'IEM · 4 Driver',
      specs: ['DD+BA+Planar+Piezo', 'Mic tháo rời', 'Web EQ'],
      stock: 9,
      status: 'Sẵn hàng',
      image: 'product/headphone/WL/WLmouse YU 羽 IEM/wlmouse-yu-iem-tai-nghe-in-ear-ch-i-game-co-mic-thao-r-i-4-driver-1265028038.avif',
      colors: [
        {
          label: 'Tiêu chuẩn',
          hex: '#8b5cf6',
          img: 'product/headphone/WL/WLmouse YU 羽 IEM/wlmouse-yu-iem-tai-nghe-in-ear-ch-i-game-co-mic-thao-r-i-4-driver-1265028038.avif'
        }
      ],
      gallery: [
        'product/headphone/WL/WLmouse YU 羽 IEM/wlmouse-yu-iem-tai-nghe-in-ear-ch-i-game-co-mic-thao-r-i-4-driver-1265028038.avif',
        'product/headphone/WL/WLmouse YU 羽 IEM/wlmouse-yu-iem-tai-nghe-in-ear-ch-i-game-co-mic-thao-r-i-4-driver-1265028039.avif',
        'product/headphone/WL/WLmouse YU 羽 IEM/wlmouse-yu-iem-tai-nghe-in-ear-ch-i-game-co-mic-thao-r-i-4-driver-1265028040.avif',
        'product/headphone/WL/WLmouse YU 羽 IEM/wlmouse-yu-iem-tai-nghe-in-ear-ch-i-game-co-mic-thao-r-i-4-driver-1265028041.avif'
      ],
      highlights: [
        'Kết hợp 4 công nghệ driver: 1 Dynamic 9mm + 1 BA + 1 Planar Magnetic + 1 Piezo gốm',
        'Faceplate kim loại CNC họa tiết lông vũ tinh xảo cùng housing resin y tế ôm tai',
        'Tặng kèm 2 dây: cáp đồng OFC mạ bạc (3.5mm/4.4mm) và cáp USB-C DSP kèm mic rời',
        'Tinh chỉnh EQ trực tiếp trên trình duyệt web tối ưu cho FPS, MOBA và nghe nhạc'
      ],
      tagline: '4 công nghệ Driver hòa quyện trong thiết kế lông vũ',
      taglineDesc: 'WLmouse YU 羽 IEM cân bằng hoàn hảo giữa nhu cầu nghe nhạc Hi-Fi chi tiết và định vị âm thanh trong game.',
      detailSpecs: [
        { label: 'Kiểu dáng', value: 'In-Ear Monitor (IEM) 2-pin 0.78mm' },
        { label: 'Cấu hình Driver', value: '4-Way Hybrid (DD + BA + Planar + Piezo)' },
        { label: 'Kết nối', value: '3.5mm / 4.4mm Analog & USB-C DSP' },
        { label: 'Micro', value: 'Boom Mic tháo rời chống ồn' },
        { label: 'Bảo hành', value: '12 tháng chính hãng' }
      ],
      keyMetrics: [
        { value: '4-Way', label: 'DD+BA+Planar+Piezo' },
        { value: '3.5 / 4.4', label: 'Jack chuyển đổi' },
        { value: 'Web EQ', label: 'Tùy chỉnh qua DSP' }
      ],
      relatedIds: ['hs-04', 'hs-02', 'hs-01', 'mouse-04']
    }
  ];

  function cloneDefaultProducts() {
    return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  }

  function loadProductsFromStorage() {
    try {
      const raw = localStorage.getItem(PRODUCT_STORAGE_KEY);
      if (!raw) {
        const initial = cloneDefaultProducts();
        localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(initial));
        return initial;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return cloneDefaultProducts();
      }
      const defaultMap = new Map(DEFAULT_PRODUCTS.map((p) => [p.id, p]));
      let changed = false;

      const merged = parsed.map((item) => {
        const def = defaultMap.get(item.id);
        let gallery = item.gallery;
        if (
          def &&
          Array.isArray(def.gallery) &&
          def.gallery.length > 1 &&
          (!Array.isArray(gallery) || gallery.length <= 1)
        ) {
          gallery = def.gallery.slice();
          changed = true;
        }
        return {
          ...item,
          gallery,
          stock: typeof item.stock === 'number' && !Number.isNaN(item.stock) ? item.stock : 10
        };
      });

      const existingIds = new Set(merged.map((item) => item.id));
      DEFAULT_PRODUCTS.forEach((def) => {
        if (!existingIds.has(def.id)) {
          merged.push(JSON.parse(JSON.stringify(def)));
          changed = true;
        }
      });

      if (changed) {
        try {
          localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(merged));
        } catch (e) {}
      }

      return merged;
    } catch (e) {
      return cloneDefaultProducts();
    }
  }

  let ALL_PRODUCTS = loadProductsFromStorage();

  function saveProductsData(products) {
    ALL_PRODUCTS = Array.isArray(products) ? products : [];
    global.ALL_PRODUCTS = ALL_PRODUCTS;
    try {
      localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(ALL_PRODUCTS));
    } catch (e) {
      // Ignore storage quota errors
    }
    return ALL_PRODUCTS;
  }

  function resetProductsData() {
    return saveProductsData(cloneDefaultProducts());
  }

  /**
   * Tìm sản phẩm theo ID (mặc định trả về sản phẩm đầu tiên nếu không truyền id)
   */
  function getProductById(id) {
    if (!id) return ALL_PRODUCTS[0] || null;
    return ALL_PRODUCTS.find((item) => item.id === id) || null;
  }

  /**
   * Lấy danh sách sản phẩm liên quan
   */
  function getRelatedProducts(product, limit) {
    const count = limit || 4;
    if (!product) return ALL_PRODUCTS.slice(0, count);

    if (Array.isArray(product.relatedIds) && product.relatedIds.length > 0) {
      const matched = product.relatedIds
        .map((relId) => ALL_PRODUCTS.find((item) => item.id === relId))
        .filter(Boolean);
      if (matched.length > 0) return matched.slice(0, count);
    }

    return ALL_PRODUCTS.filter((item) => item.id !== product.id).slice(0, count);
  }

  global.DEFAULT_PRODUCTS = DEFAULT_PRODUCTS;
  global.ALL_PRODUCTS = ALL_PRODUCTS;
  global.saveProductsData = saveProductsData;
  global.resetProductsData = resetProductsData;
  global.getProductById = getProductById;
  global.getRelatedProducts = getRelatedProducts;
})(window);
