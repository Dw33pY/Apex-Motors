/* ============================================
   APEX MOTORS — Main JavaScript
   Engineered with precision by Dw33pY
   ============================================ */

(function () {
  'use strict';

  gsap.registerPlugin(ScrollTrigger);

  /* =============================================
     CAR INVENTORY DATA
     ============================================= */
  var carsData = [
    {
      id: 0,
      name: '911 GT3 RS',
      brand: 'Porsche',
      year: 2024,
      price: 241300,
      condition: 'new',
      hp: 518,
      speed: '0-60: 3.2s',
      topSpeed: '184 mph',
      engine: '4.0L Flat-6',
      transmission: '7-Speed PDK',
      drivetrain: 'RWD',
      mileage: 'New',
      fuel: 'Gasoline',
      color: 'Python Green',
      image: 'https://picsum.photos/seed/apex-porsche-gt3/800/600',
      description: 'The ultimate expression of naturally aspirated Porsche performance. The GT3 RS features a high-revving 4.0-liter flat-six producing 518 horsepower, paired with race-derived aerodynamics including an active DRS wing. Every component is engineered for the track yet refined for the road.'
    },
    {
      id: 1,
      name: 'M4 CSL',
      brand: 'BMW',
      year: 2024,
      price: 139900,
      condition: 'new',
      hp: 543,
      speed: '0-60: 3.5s',
      topSpeed: '191 mph',
      engine: '3.0L Twin-Turbo I6',
      transmission: '8-Speed M Auto',
      drivetrain: 'RWD',
      mileage: 'New',
      fuel: 'Gasoline',
      color: 'Frozen Brooklands Green',
      image: 'https://picsum.photos/seed/apex-bmw-m4/800/600',
      description: 'The CSL — Competition, Sport, Lightweight — is the sharpest M4 ever built. With 543 horsepower channeled through the rear wheels, carbon fiber construction throughout, and a chassis tuned on the Nürburgring, this is a driver\'s car in its purest form. Limited to 1,000 units worldwide.'
    },
    {
      id: 2,
      name: 'AMG GT 63 S',
      brand: 'Mercedes-Benz',
      year: 2024,
      price: 182900,
      condition: 'new',
      hp: 630,
      speed: '0-60: 3.1s',
      topSpeed: '196 mph',
      engine: '4.0L Twin-Turbo V8',
      transmission: '9-Speed AMG Speedshift',
      drivetrain: 'AWD',
      mileage: 'New',
      fuel: 'Gasoline',
      color: 'Obsidian Black',
      image: 'https://picsum.photos/seed/apex-amg-gt/800/600',
      description: 'The four-door supercar that defies convention. A hand-built AMG 4.0-liter V8 biturbo delivers 630 horsepower to all four wheels through a sophisticated all-wheel-drive system. The result is explosive performance wrapped in hand-finished luxury — a grand tourer that can humble dedicated sports cars.'
    },
    {
      id: 3,
      name: 'RS e-tron GT',
      brand: 'Audi',
      year: 2024,
      price: 149900,
      condition: 'new',
      hp: 637,
      speed: '0-60: 3.1s',
      topSpeed: '155 mph',
      engine: 'Dual Electric Motors',
      transmission: '2-Speed Auto',
      drivetrain: 'AWD',
      mileage: 'New',
      fuel: 'Electric',
      color: 'Daytona Grey',
      image: 'https://picsum.photos/seed/apex-audi-etron/800/600',
      description: 'Audi\'s electrified grand tourer proves that sustainable performance needs no compromise. With 637 horsepower from a dual-motor setup, adaptive air suspension, and 800-volt architecture enabling 270 kW fast charging, the RS e-tron GT delivers a new kind of driving excitement.'
    },
    {
      id: 4,
      name: 'Huracán EVO',
      brand: 'Lamborghini',
      year: 2024,
      price: 328000,
      condition: 'new',
      hp: 631,
      speed: '0-60: 2.9s',
      topSpeed: '202 mph',
      engine: '5.2L V10',
      transmission: '7-Speed DCT',
      drivetrain: 'AWD',
      mileage: 'New',
      fuel: 'Gasoline',
      color: 'Verde Mantis',
      image: 'https://picsum.photos/seed/apex-lambo-spotlight/800/600',
      description: 'The naturally aspirated V10 is an endangered species — and the Huracán EVO is its most thrilling embodiment. 631 horsepower screams to an 8,500 rpm redline while advanced active aero and all-wheel steering keep this Italian masterpiece composed at any speed. A sensory experience unlike anything else on the road.'
    },
    {
      id: 5,
      name: '720S',
      brand: 'McLaren',
      year: 2023,
      price: 289500,
      condition: 'cpo',
      hp: 710,
      speed: '0-60: 2.7s',
      topSpeed: '212 mph',
      engine: '4.0L Twin-Turbo V8',
      transmission: '7-Speed SSG',
      drivetrain: 'RWD',
      mileage: '4,200 mi',
      fuel: 'Gasoline',
      color: 'Vulcan Yellow',
      image: 'https://picsum.photos/seed/apex-mclaren-720/800/600',
      description: 'The McLaren 720S redefined the supercar benchmark when it arrived. Its carbon fiber Monocage II chassis, 710-horsepower twin-turbo V8, and groundbreaking aerodynamics — including the variable drift control system — make it devastatingly fast yet surprisingly approachable. This certified example has only 4,200 miles.'
    },
    {
      id: 6,
      name: 'RS Q8',
      brand: 'Audi',
      year: 2023,
      price: 119800,
      condition: 'cpo',
      hp: 591,
      speed: '0-60: 3.7s',
      topSpeed: '190 mph',
      engine: '4.0L Twin-Turbo V8',
      transmission: '8-Speed Tiptronic',
      drivetrain: 'AWD',
      mileage: '8,500 mi',
      fuel: 'Gasoline',
      color: 'Nardo Grey',
      image: 'https://picsum.photos/seed/apex-audi-rsq8/800/600',
      description: 'The fastest SUV to lap the Nürburgring. The RS Q8 combines a 591-horsepower twin-turbo V8 with all-wheel drive, adaptive air suspension, and four-wheel steering to create a 5,500-pound vehicle that handles like something half its weight. Practicality and performance in perfect balance.'
    },
    {
      id: 7,
      name: 'M8 Competition',
      brand: 'BMW',
      year: 2023,
      price: 134900,
      condition: 'cpo',
      hp: 617,
      speed: '0-60: 2.9s',
      topSpeed: '190 mph',
      engine: '4.4L Twin-Turbo V8',
      transmission: '8-Speed M Auto',
      drivetrain: 'AWD',
      mileage: '6,100 mi',
      fuel: 'Gasoline',
      color: 'Isle of Man Green',
      image: 'https://picsum.photos/seed/apex-bmw-m8/800/600',
      description: 'The M8 Competition is BMW\'s grand touring flagship at its most aggressive. A 617-horsepower twin-turbo V8, M xDrive all-wheel drive, and a cabin dressed in the finest leather and carbon fiber create a vehicle that devours continents as effortlessly as it dispatches mountain passes.'
    },
    {
      id: 8,
      name: 'Cullinan',
      brand: 'Rolls-Royce',
      year: 2022,
      price: 345000,
      condition: 'preowned',
      hp: 563,
      speed: '0-60: 4.8s',
      topSpeed: '155 mph',
      engine: '6.75L Twin-Turbo V12',
      transmission: '8-Speed ZF Auto',
      drivetrain: 'AWD',
      mileage: '12,300 mi',
      fuel: 'Gasoline',
      color: 'Andalusian White',
      image: 'https://picsum.photos/seed/apex-rolls-cullinan/800/600',
      description: 'The world\'s most luxurious SUV. Beneath its commanding presence lies Rolls-Royce\'s legendary 6.75-liter V12, delivering power with the silkiness that defines the brand. The interior — available in any combination of over 44,000 exterior colors and countless wood and leather selections — is a private lounge on wheels.'
    },
    {
      id: 9,
      name: 'Continental GT Speed',
      brand: 'Bentley',
      year: 2022,
      price: 267500,
      condition: 'preowned',
      hp: 650,
      speed: '0-60: 3.5s',
      topSpeed: '208 mph',
      engine: '6.0L W12',
      transmission: '8-Speed DCT',
      drivetrain: 'AWD',
      mileage: '9,800 mi',
      fuel: 'Gasoline',
      color: 'Verdant Green',
      image: 'https://picsum.photos/seed/apex-bentley-gt/800/600',
      description: 'The final W12-powered Continental GT Speed is the definitive grand tourer. With 650 horsepower from Bentley\'s hand-assembled 6.0-liter W12, three-chamber adaptive air suspension, and an interior that blends cutting-edge technology with 100 years of craftsmanship, it is a masterpiece of both engineering and art.'
    },
    {
      id: 10,
      name: '911 Turbo S',
      brand: 'Porsche',
      year: 2022,
      price: 224900,
      condition: 'preowned',
      hp: 640,
      speed: '0-60: 2.6s',
      topSpeed: '205 mph',
      engine: '3.8L Twin-Turbo Flat-6',
      transmission: '8-Speed PDK',
      drivetrain: 'AWD',
      mileage: '14,500 mi',
      fuel: 'Gasoline',
      color: 'GT Silver Metallic',
      image: 'https://picsum.photos/seed/apex-porsche-turbo-s/800/600',
      description: 'The 911 Turbo S is the apex of everyday supercar performance. Its 640-horsepower twin-turbo flat-six launches to 60 mph in just 2.6 seconds — yet remains composed, comfortable, and usable as a daily driver. Porsche PDK all-wheel drive ensures all that power translates to the road with surgical precision.'
    },
    {
      id: 11,
      name: 'Model S Plaid',
      brand: 'Tesla',
      year: 2023,
      price: 108900,
      condition: 'cpo',
      hp: 1020,
      speed: '0-60: 1.99s',
      topSpeed: '200 mph',
      engine: 'Tri Motor Electric',
      transmission: 'Single-Speed',
      drivetrain: 'AWD',
      mileage: '7,200 mi',
      fuel: 'Electric',
      color: 'Pearl White Multi-Coat',
      image: 'https://picsum.photos/seed/apex-tesla-plaid/800/600',
      description: 'With 1,020 horsepower from three electric motors, the Model S Plaid is the quickest production sedan ever built. Its 1.99-second 0-60 time defies belief, while a 396-mile range and Tesla\'s Supercharger network make cross-country travel effortless. The future of performance is already here.'
    }
  ];

  /* =============================================
     PRELOADER
     ============================================= */
  function initPreloader() {
    var preloader = document.getElementById('preloader');
    if (!preloader) return;
    var barFill = preloader.querySelector('.preloader-bar-fill');

    gsap.to(barFill, {
      width: '100%',
      duration: 1.4,
      ease: 'power2.inOut',
      onComplete: function () {
        gsap.to(preloader.querySelector('.preloader-brand'), {
          y: -20, opacity: 0, duration: 0.5, ease: 'power3.in'
        });
        gsap.to(preloader.querySelector('.preloader-bar'), {
          opacity: 0, duration: 0.4, delay: 0.1
        });
        gsap.to(preloader, {
          opacity: 0, visibility: 'hidden',
          duration: 0.5, delay: 0.5, ease: 'power3.inOut',
          onComplete: function () {
            preloader.style.display = 'none';
            initHeroAnimations();
            initScrollAnimations();
          }
        });
      }
    });
  }

  /* =============================================
     HERO ANIMATIONS
     ============================================= */
  function initHeroAnimations() {
    var heroEls = document.querySelectorAll('.hero-anim');
    if (!heroEls.length) return;
    gsap.to(heroEls, {
      opacity: 1, y: 0, duration: 1,
      stagger: 0.15, ease: 'power3.out', delay: 0.1
    });
  }

  /* =============================================
     SPOTLIGHT ANIMATIONS (Cars Page)
     ============================================= */
  function initSpotlightAnimations() {
    var els = document.querySelectorAll('.spotlight-anim');
    if (!els.length) return;
    gsap.to(els, {
      opacity: 1, y: 0, duration: 0.9,
      stagger: 0.1, ease: 'power3.out', delay: 0.2
    });
  }

  /* =============================================
     SCROLL-TRIGGERED ANIMATIONS
     ============================================= */
  function initScrollAnimations() {
    gsap.utils.toArray('.reveal-up').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.reveal-left').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.reveal-right').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.stagger-group').forEach(function (group) {
      var children = group.children;
      if (!children.length) return;
      gsap.to(children, {
        opacity: 1, y: 0, duration: 0.7,
        stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.stat-number').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (isNaN(target)) return;
      var obj = { val: 0 };
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
        onUpdate: function () {
          el.textContent = Math.round(obj.val).toLocaleString();
        }
      });
    });
  }

  /* =============================================
     NAVBAR SCROLL
     ============================================= */
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;
    var hasPreloader = !!document.getElementById('preloader');
    if (!hasPreloader && window.scrollY > 60) navbar.classList.add('scrolled');

    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* =============================================
     MOBILE MENU
     ============================================= */
  function initMobileMenu() {
    var hamburger = document.getElementById('hamburger');
    var menuClose = document.getElementById('menuClose');
    var mobileMenu = document.getElementById('mobileMenu');
    if (!hamburger || !mobileMenu) return;

    function openMenu() {
      mobileMenu.classList.add('open');
      hamburger.classList.add('active');
      document.body.style.overflow = 'hidden';
      gsap.fromTo(mobileMenu.querySelectorAll('.mobile-menu-link'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.15 }
      );
    }

    function closeMenu() {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function () {
      mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
    });
    if (menuClose) menuClose.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });
  }

  /* =============================================
     BACK TO TOP
     ============================================= */
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    function onScroll() { btn.classList.toggle('visible', window.scrollY > 600); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =============================================
     WHATSAPP BUTTON
     ============================================= */
  function initWhatsApp() {
    var btn = document.querySelector('.whatsapp-btn');
    if (!btn) return;
    function onScroll() { btn.classList.toggle('visible', window.scrollY > 400); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* =============================================
     CONTACT FORM
     ============================================= */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelectorAll('.form-input').forEach(function (input) { input.classList.remove('error'); });
      form.querySelectorAll('.form-error').forEach(function (span) { span.classList.remove('visible'); span.textContent = ''; });

      var isValid = true;
      var firstError = null;

      form.querySelectorAll('[required]').forEach(function (field) {
        var value = field.value.trim();
        var errorSpan = field.parentElement.querySelector('.form-error');
        if (!value) {
          isValid = false; field.classList.add('error');
          if (errorSpan) { errorSpan.textContent = 'This field is required.'; errorSpan.classList.add('visible'); }
          if (!firstError) firstError = field; return;
        }
        if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          isValid = false; field.classList.add('error');
          if (errorSpan) { errorSpan.textContent = 'Please enter a valid email address.'; errorSpan.classList.add('visible'); }
          if (!firstError) firstError = field; return;
        }
      });

      if (!isValid) { if (firstError) firstError.focus(); return; }

      var btnText = form.querySelector('.btn-text');
      var btnLoading = form.querySelector('.btn-loading');
      var submitBtn = form.querySelector('button[type="submit"]');
      var successMsg = document.getElementById('formSuccess');

      if (btnText) btnText.classList.add('hidden');
      if (btnLoading) btnLoading.classList.remove('hidden');
      if (submitBtn) submitBtn.disabled = true;

      setTimeout(function () {
        if (btnText) btnText.classList.remove('hidden');
        if (btnLoading) btnLoading.classList.add('hidden');
        if (submitBtn) submitBtn.disabled = false;
        form.reset();
        if (successMsg) {
          successMsg.classList.remove('hidden');
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(function () { successMsg.classList.add('hidden'); }, 6000);
        }
      }, 1800);
    });

    form.querySelectorAll('.form-input').forEach(function (input) {
      input.addEventListener('input', function () {
        input.classList.remove('error');
        var errorSpan = input.parentElement.querySelector('.form-error');
        if (errorSpan) { errorSpan.classList.remove('visible'); errorSpan.textContent = ''; }
      });
    });
  }

  /* =============================================
     CAR INVENTORY SYSTEM
     ============================================= */
  var currentFilter = 'all';
  var currentSearch = '';
  var currentSort = 'default';

  function getConditionBadge(condition) {
    var map = {
      new: '<span class="badge-new">New</span>',
      cpo: '<span class="badge-cpo">Certified</span>',
      preowned: '<span class="badge-preowned">Pre-Owned</span>'
    };
    return map[condition] || '';
  }

  function getConditionLabel(condition) {
    var map = { new: 'New', cpo: 'Certified Pre-Owned', preowned: 'Pre-Owned' };
    return map[condition] || condition;
  }

  function formatPrice(price) {
    return '$' + price.toLocaleString();
  }

  function filterAndSortCars() {
    var filtered = carsData.filter(function (car) {
      var matchFilter = currentFilter === 'all' || car.condition === currentFilter;
      var matchSearch = currentSearch === '' ||
        car.name.toLowerCase().indexOf(currentSearch) !== -1 ||
        car.brand.toLowerCase().indexOf(currentSearch) !== -1;
      return matchFilter && matchSearch;
    });

    if (currentSort === 'price-asc') {
      filtered.sort(function (a, b) { return a.price - b.price; });
    } else if (currentSort === 'price-desc') {
      filtered.sort(function (a, b) { return b.price - a.price; });
    } else if (currentSort === 'hp-desc') {
      filtered.sort(function (a, b) { return b.hp - a.hp; });
    } else if (currentSort === 'year-desc') {
      filtered.sort(function (a, b) { return b.year - a.year; });
    }

    return filtered;
  }

  function renderCarCard(car) {
    return '<div class="inv-card" data-car-id="' + car.id + '">' +
      '<div class="inv-card-img relative">' +
        '<img src="' + car.image + '" alt="' + car.year + ' ' + car.brand + ' ' + car.name + '" loading="lazy">' +
        '<div class="absolute top-3 left-3 z-[2]">' + getConditionBadge(car.condition) + '</div>' +
      '</div>' +
      '<div class="p-5">' +
        '<div class="flex items-start justify-between mb-1.5">' +
          '<div>' +
            '<p class="text-apex-muted text-[11px] uppercase tracking-wider mb-0.5">' + car.brand + '</p>' +
            '<h3 class="font-heading font-bold text-sm leading-snug pr-2">' + car.year + ' ' + car.name + '</h3>' +
          '</div>' +
          '<span class="text-apex-gold font-bold text-sm whitespace-nowrap">' + formatPrice(car.price) + '</span>' +
        '</div>' +
        '<p class="text-apex-muted text-xs mb-3">' + car.engine + ' · ' + car.hp + ' HP · ' + car.speed + '</p>' +
        '<div class="inv-card-specs">' +
          '<div class="inv-spec-item"><i class="ri-speed-line"></i> ' + car.topSpeed + '</div>' +
          '<div class="inv-spec-item"><i class="ri-settings-3-line"></i> ' + car.transmission.split('-')[0].trim() + '</div>' +
          '<div class="inv-spec-item"><i class="ri-roadster-line"></i> ' + car.drivetrain + '</div>' +
          '<div class="inv-spec-item"><i class="ri-gas-station-line"></i> ' + car.fuel + '</div>' +
        '</div>' +
        '<button class="modal-trigger-btn w-full mt-3 py-2.5 rounded-md text-xs font-semibold tracking-wide transition-all duration-300 bg-white/[0.03] border border-white/[0.08] text-apex-muted hover:bg-apex-gold/10 hover:border-apex-gold/30 hover:text-apex-gold" data-car-id="' + car.id + '">' +
          'View Details <i class="ri-arrow-right-line text-[10px] ml-1"></i>' +
        '</button>' +
      '</div>' +
    '</div>';
  }

  function renderCarsGrid() {
    var grid = document.getElementById('carsGrid');
    var countEl = document.getElementById('carCount');
    var noResults = document.getElementById('noResults');
    if (!grid) return;

    var cars = filterAndSortCars();

    if (countEl) countEl.textContent = cars.length;

    if (cars.length === 0) {
      grid.innerHTML = '';
      if (noResults) noResults.classList.remove('hidden');
      return;
    }

    if (noResults) noResults.classList.add('hidden');

    grid.innerHTML = cars.map(renderCarCard).join('');

    // Animate cards in
    gsap.fromTo(grid.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' }
    );

    // Bind click events
    grid.querySelectorAll('.modal-trigger-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        openCarModal(parseInt(this.getAttribute('data-car-id'), 10));
      });
    });

    grid.querySelectorAll('.inv-card').forEach(function (card) {
      card.addEventListener('click', function () {
        openCarModal(parseInt(this.getAttribute('data-car-id'), 10));
      });
    });
  }

  function initCarInventory() {
    var grid = document.getElementById('carsGrid');
    if (!grid) return;

    // Render initial
    renderCarsGrid();

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        currentFilter = this.getAttribute('data-filter');
        renderCarsGrid();
      });
    });

    // Search
    var searchInput = document.getElementById('carSearch');
    if (searchInput) {
      var searchTimeout;
      searchInput.addEventListener('input', function () {
        var self = this;
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(function () {
          currentSearch = self.value.trim().toLowerCase();
          renderCarsGrid();
        }, 200);
      });
    }

    // Sort
    var sortSelect = document.getElementById('carSort');
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        currentSort = this.value;
        renderCarsGrid();
      });
    }

    // Spotlight trigger
    document.querySelectorAll('.spotlight-modal-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openCarModal(parseInt(this.getAttribute('data-car-id'), 10));
      });
    });
  }

  /* =============================================
     CAR DETAIL MODAL
     ============================================= */
  function openCarModal(carId) {
    var car = carsData.find(function (c) { return c.id === carId; });
    if (!car) return;

    var modal = document.getElementById('carModal');
    if (!modal) return;

    document.getElementById('modalImage').src = car.image;
    document.getElementById('modalImage').alt = car.year + ' ' + car.brand + ' ' + car.name;
    document.getElementById('modalBrand').textContent = car.brand;
    document.getElementById('modalName').textContent = car.year + ' ' + car.name;
    document.getElementById('modalEngine').textContent = car.engine;
    document.getElementById('modalPrice').textContent = formatPrice(car.price);
    document.getElementById('modalDescription').textContent = car.description;

    var conditionEl = document.getElementById('modalCondition');
    conditionEl.className = 'condition-badge badge-' + car.condition;
    conditionEl.textContent = getConditionLabel(car.condition);

    document.getElementById('modalYear').textContent = car.year + ' · ' + car.mileage;

    var specsHtml =
      '<div class="modal-spec-item"><i class="ri-speed-line"></i><span class="modal-spec-value">' + car.hp + ' HP</span><span class="modal-spec-label">Power</span></div>' +
      '<div class="modal-spec-item"><i class="ri-dashboard-3-line"></i><span class="modal-spec-value">' + car.speed + '</span><span class="modal-spec-label">Acceleration</span></div>' +
      '<div class="modal-spec-item"><i class="ri-speed-up-line"></i><span class="modal-spec-value">' + car.topSpeed + '</span><span class="modal-spec-label">Top Speed</span></div>' +
      '<div class="modal-spec-item"><i class="ri-settings-3-line"></i><span class="modal-spec-value">' + car.transmission.split(' ')[0] + '</span><span class="modal-spec-label">Transmission</span></div>' +
      '<div class="modal-spec-item"><i class="ri-roadster-line"></i><span class="modal-spec-value">' + car.drivetrain + '</span><span class="modal-spec-label">Drivetrain</span></div>' +
      '<div class="modal-spec-item"><i class="ri-gas-station-line"></i><span class="modal-spec-value">' + car.fuel + '</span><span class="modal-spec-label">Fuel Type</span></div>';

    document.getElementById('modalSpecs').innerHTML = specsHtml;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.car-modal-scroll').scrollTop = 0;
  }

  function closeCarModal() {
    var modal = document.getElementById('carModal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initCarModal() {
    var modal = document.getElementById('carModal');
    if (!modal) return;

    document.getElementById('modalClose').addEventListener('click', closeCarModal);
    document.getElementById('modalOverlay').addEventListener('click', closeCarModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeCarModal();
    });
  }

  /* =============================================
     SMOOTH SCROLL
     ============================================= */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* =============================================
     INITIALIZE
     ============================================= */
  function init() {
    initNavbar();
    initMobileMenu();
    initBackToTop();
    initWhatsApp();
    initContactForm();
    initSmoothScroll();
    initCarInventory();
    initCarModal();

    var hasPreloader = !!document.getElementById('preloader');
    if (hasPreloader) {
      initPreloader();
    } else {
      initSpotlightAnimations();
      initScrollAnimations();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.addEventListener('load', function () {
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  });

})();