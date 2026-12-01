document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playPauseIcon = playPauseBtn.querySelector('i');

  let currentIndex = 0;
  let isPlaying = true;
  let slideInterval;
  const INTERVAL_TIME = 4000; // Tự động chuyển slide sau mỗi 4 giây (4000ms)

  // Hàm hiển thị Slide theo Index
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    currentIndex = index;
  }

  // Chuyển sang slide tiếp theo
  function nextSlide() {
    let nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
  }

  // Khởi chạy đếm giờ tự động
  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, INTERVAL_TIME);
    isPlaying = true;
    playPauseIcon.className = 'fa-solid fa-pause';
  }

  // Dừng đếm giờ
  function pauseAutoSlide() {
    clearInterval(slideInterval);
    isPlaying = false;
    playPauseIcon.className = 'fa-solid fa-play';
  }

  // Sự kiện khi click vào các nút số (1, 2, 3, 4, 5)
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.getAttribute('data-index'));
      showSlide(index);
      
      // Nếu đang chạy thì reset lại timer để đủ 4 giây cho slide mới
      if (isPlaying) {
        clearInterval(slideInterval);
        startAutoSlide();
      }
    });
  });

  // Sự kiện khi click vào nút Bắt đầu / Tạm dừng (Play / Pause)
  playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
      pauseAutoSlide();
    } else {
      startAutoSlide();
    }
  });

  // Bắt đầu chạy slide ngay khi tải trang
  startAutoSlide();
});

// Logic them gio hang va dat hang gia lap da duoc chuyen sang js/order-mock.js
// Giu nguyen cac logic ve slider va danh gia ben duoi

// danh gia section
document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.testimonials-slider-wrapper');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (wrapper && prevBtn && nextBtn) {
    const scrollAmount = 334; // Chiều rộng thẻ (310px) + khoảng cách gap (24px)

    nextBtn.addEventListener('click', () => {
      wrapper.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    });

    prevBtn.addEventListener('click', () => {
      wrapper.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    });
  }
});

// Điều hướng sang trang chi tiết khi bấm vào hình ảnh sản phẩm ở trang chủ
document.addEventListener('DOMContentLoaded', () => {
  const INDEX_PRODUCT_ALIAS = {
    'bc-02': 'mouse-01', // Scyrox V6
    'mv-03': 'mouse-02'  // Razer Viper V4 Pro
  };

  document.querySelectorAll('.product-card .product-image').forEach((imgBox) => {
    const imgEl = imgBox.querySelector('img');
    if (imgEl) imgEl.style.cursor = 'pointer';

    imgBox.addEventListener('click', (e) => {
      if (e.target.closest('.btn-quick-add')) return;

      const card = imgBox.closest('.product-card');
      if (!card) return;

      const rawId = card.dataset.id || '';
      const targetId = INDEX_PRODUCT_ALIAS[rawId] || rawId;
      if (!targetId) return;

      if (!INDEX_PRODUCT_ALIAS[rawId]) {
        const quickBtn = card.querySelector('.btn-quick-add');
        const name = card.querySelector('.product-name')?.textContent?.trim() || 'Sản phẩm Gaming Gear';
        const price = Number(quickBtn?.dataset.price) || 0;
        const image = imgEl?.getAttribute('src') || '';
        const subtitles = Array.from(card.querySelectorAll('.product-subtext'))
          .map((el) => el.textContent.trim())
          .filter(Boolean);

        try {
          sessionStorage.setItem(
            'pcx_preview_product',
            JSON.stringify({
              id: targetId,
              name,
              brand: name.split(' ')[0] || 'WorldGear',
              subtitle: subtitles.join(' · '),
              price,
              image,
              status: 'Sẵn hàng'
            })
          );
        } catch (err) {}
      }

      window.location.href = `product-detail.html?id=${encodeURIComponent(targetId)}`;
    });
  });
});