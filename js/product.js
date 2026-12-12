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
      categoryUrl: 'index.html#best-sellers',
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
      categoryUrl: 'index.html#best-sellers',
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
      categoryUrl: 'index.html#best-sellers',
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
      categoryUrl: 'index.html#new-arrivals',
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
      categoryUrl: 'index.html#new-arrivals',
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
      categoryUrl: 'index.html#new-arrivals',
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
      categoryUrl: 'index.html#accessories-section',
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
