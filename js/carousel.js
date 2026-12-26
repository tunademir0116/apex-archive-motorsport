/**
 * APEX ARCHIVE — Row 1 Hero Carousel (8 Slides + 8 Progress Bars)
 * Ok tuşları yerine 8 adet animasyonlu progress bar kontrolü.
 */

(function initHeroCarousel() {
  const carouselEl = document.getElementById('heroCarousel');
  const slidesContainer = document.getElementById('carouselSlides');
  const progressContainer = document.getElementById('carouselProgress');
  if (!carouselEl || !slidesContainer || !progressContainer || typeof VEHICLES === 'undefined') return;

  const heroCars = VEHICLES.filter((v) => v.carousel).slice(0, 8);
  const SLIDE_DURATION = 5500; // ms
  let currentIndex = 0;
  let elapsed = 0;
  let lastTimestamp = null;
  let rafId = null;
  let isPaused = false;

  // Build slides
  slidesContainer.innerHTML = heroCars.map((car, i) => `
    <div class="carousel-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      <img
        class="carousel-slide-bg"
        src="${resolveAsset(car.image)}"
        alt="${car.name}"
        onerror="imgErrorHandler(this, '${car.fallbackUrl}')"
        loading="${i === 0 ? 'eager' : 'lazy'}"
      />
      <div class="carousel-overlay"></div>
      <div class="carousel-center-content">
        <div class="carousel-eyebrow">${car.categoryLabel} · ${car.year}</div>
        <h1 class="carousel-title">${car.name}</h1>
        <div class="carousel-meta">${car.engine} &nbsp;·&nbsp; ${car.power} &nbsp;·&nbsp; ${car.weight}</div>
        <a href="${resolvePage('html/detay.html')}?id=${car.id}" class="btn-apex btn-apex-sm btn-apex-ghost">
          Explore <i class="bi bi-arrow-right"></i>
        </a>
      </div>
    </div>
  `).join('');

  // Build 8 clickable progress bars
  progressContainer.innerHTML = heroCars.map((car, i) => `
    <button
      type="button"
      class="progress-segment ${i === 0 ? 'active' : ''}"
      data-index="${i}"
      aria-label="${car.name} slaytına geç"
    >
      <div class="progress-track">
        <div class="progress-fill" data-fill="${i}"></div>
      </div>
      <span class="progress-label">${String(i + 1).padStart(2, '0')} ${car.shortName}</span>
    </button>
  `).join('');

  const slides = Array.from(slidesContainer.querySelectorAll('.carousel-slide'));
  const segments = Array.from(progressContainer.querySelectorAll('.progress-segment'));
  const fills = Array.from(progressContainer.querySelectorAll('.progress-fill'));

  function goToSlide(index) {
    currentIndex = (index + heroCars.length) % heroCars.length;
    elapsed = 0;
    lastTimestamp = null;

    slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));
    segments.forEach((seg, i) => {
      seg.classList.toggle('active', i === currentIndex);
      seg.classList.toggle('completed', i < currentIndex);
      fills[i].style.width = i < currentIndex ? '100%' : '0%';
    });
  }

  function tick(timestamp) {
    if (!isPaused) {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;
      elapsed += delta;

      const pct = Math.min(100, (elapsed / SLIDE_DURATION) * 100);
      fills[currentIndex].style.width = pct + '%';

      if (elapsed >= SLIDE_DURATION) {
        goToSlide(currentIndex + 1);
      }
    } else {
      lastTimestamp = timestamp;
    }
    rafId = requestAnimationFrame(tick);
  }

  // Click on progress bar segments
  segments.forEach((seg) => {
    seg.addEventListener('click', () => {
      const target = Number(seg.dataset.index);
      goToSlide(target);
    });
  });

  // Pause on hover over center CTA or progress bars
  progressContainer.addEventListener('mouseenter', () => { isPaused = true; });
  progressContainer.addEventListener('mouseleave', () => { isPaused = false; });

  // Touch swipe support
  let touchStartX = 0;
  carouselEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  carouselEl.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 55) {
      goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (window.scrollY < window.innerHeight * 0.6) {
      if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
      if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
    }
  });

  goToSlide(0);
  rafId = requestAnimationFrame(tick);
})();
