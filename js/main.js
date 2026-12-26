/**
 * APEX ARCHIVE — Main Interactive Controller
 * Navigation, Mobile Drawer, Row 2 Filter Grid, Row 3 Track Showcase,
 * Row 7 Paddock Form, Toast & Scroll Reveal.
 */

(function initApp() {
  // 1. Navbar scroll state
  const navbar = document.querySelector('.apex-navbar');
  if (navbar && !navbar.classList.contains('solid-nav')) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile drawer
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const closeBtn = document.getElementById('mobileDrawerClose');
  const drawer = document.getElementById('mobileDrawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => drawer.classList.add('open'));
    if (closeBtn) closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => drawer.classList.remove('open'));
    });
  }

  // 3. Toast helper
  function showToast(message) {
    let toast = document.getElementById('apexToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'apexToast';
      toast.className = 'apex-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3600);
  }

  // 4. Row 2: Filterable compact icon grid (1 left button | 5 right category buttons)
  const miniGrid = document.getElementById('miniTilesGrid');
  const filterBtns = document.querySelectorAll('[data-garage-filter]');
  if (miniGrid && typeof VEHICLES !== 'undefined') {
    function renderMiniGrid(filter) {
      const list = filter === 'all' ? VEHICLES : VEHICLES.filter((v) => v.category === filter);
      miniGrid.innerHTML = list.map((car) => `
        <a href="${resolvePage('html/detay.html')}?id=${car.id}" class="mini-car-tile" title="${car.name} (${car.year})">
          <div class="mini-car-thumb">
            <img
              src="${resolveAsset(car.image)}"
              alt="${car.shortName}"
              onerror="imgErrorHandler(this, '${car.fallbackUrl}')"
              loading="lazy"
            />
            <span class="mini-car-badge">${car.badge}</span>
          </div>
          <div class="mini-car-label">
            ${car.shortName}
            <span class="mini-car-year">${car.year}</span>
          </div>
        </a>
      `).join('');
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderMiniGrid(btn.dataset.garageFilter);
      });
    });

    renderMiniGrid('all');
  }

  // 5. Row 3: Race Track Showcase (Driver left | Car + Explore + 6 selector buttons right)
  const stageSelectors = document.getElementById('stageSelectors');
  const stageCarImg = document.getElementById('stageCarImg');
  const stageCarChip = document.getElementById('stageCarChip');
  const stageCarTitle = document.getElementById('stageCarTitle');
  const stageCarSpec = document.getElementById('stageCarSpec');
  const stageExploreBtn = document.getElementById('stageExploreBtn');
  const stageDriverName = document.getElementById('stageDriverName');
  const stageDriverRole = document.getElementById('stageDriverRole');

  if (stageSelectors && stageCarImg && typeof VEHICLES !== 'undefined') {
    const stageCars = VEHICLES.filter((v) => v.stage).slice(0, 6);

    function selectStageCar(car) {
      stageCarImg.classList.add('fading');
      setTimeout(() => {
        stageCarImg.src = resolveAsset(car.image);
        stageCarImg.alt = car.name;
        stageCarImg.onerror = function () { imgErrorHandler(this, car.fallbackUrl); };
        if (stageCarChip) stageCarChip.textContent = `${car.categoryLabel} · ${car.year}`;
        if (stageCarTitle) stageCarTitle.textContent = car.name;
        if (stageCarSpec) stageCarSpec.textContent = `${car.engine} · ${car.power} · ${car.weight}`;
        if (stageExploreBtn) stageExploreBtn.href = `${resolvePage('html/detay.html')}?id=${car.id}`;
        stageCarImg.classList.remove('fading');
      }, 210);
    }

    stageSelectors.innerHTML = stageCars.map((car, i) => `
      <button type="button" class="stage-selector-btn ${i === 0 ? 'active' : ''}" data-car-id="${car.id}">
        ${car.stageLabel || car.shortName}
      </button>
    `).join('');

    stageSelectors.querySelectorAll('.stage-selector-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        stageSelectors.querySelectorAll('.stage-selector-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const chosen = stageCars.find((c) => c.id === btn.dataset.carId);
        if (chosen) selectStageCar(chosen);
      });
    });

    if (stageCars[0]) selectStageCar(stageCars[0]);
  }

  // 6. Row 7: Paddock Club Form
  const paddockForm = document.getElementById('paddockForm');
  const paddockFeedback = document.getElementById('paddockFeedback');
  if (paddockForm) {
    paddockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById('paddockName')?.value || '').trim();
      const emailVal = (document.getElementById('paddockEmail')?.value || '').trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (nameVal.length < 2) {
        paddockFeedback.textContent = 'Lütfen geçerli bir isim giriniz.';
        paddockFeedback.style.color = '#ff7b7b';
        return;
      }
      if (!emailOk) {
        paddockFeedback.textContent = 'Lütfen geçerli bir e-posta adresi giriniz.';
        paddockFeedback.style.color = '#ff7b7b';
        return;
      }

      paddockFeedback.textContent = `Hoş geldin ${nameVal}! Paddock Kulübü kaydın başarıyla oluşturuldu.`;
      paddockFeedback.style.color = '#c8a96b';
      showToast(`Paddock Kulübü'ne hoş geldin, ${nameVal}!`);
      paddockForm.reset();
    });
  }

  // 7. Scroll reveal observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
