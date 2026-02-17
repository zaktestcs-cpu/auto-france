/**
 * AutoFrance Premium — Main Application Script
 * Handles: car catalogue, filters, modal, contact form, scroll effects, animations
 */

'use strict';

/* ============================================================
   DATA — Car inventory
   ============================================================ */

const CARS = [
  {
    id: 1,
    marque: 'Peugeot',
    modele: '3008 GT',
    prix: 35900,
    annee: 2024,
    carburant: 'Diesel',
    kilometrage: 45000,
    puissance: '130 ch',
    transmission: 'Automatique',
    couleur: 'Gris Platinium',
    gradient: 'linear-gradient(135deg, #2c3e50 0%, #4a6741 100%)',
    icon: '🚙',
    description: 'SUV premium avec finition GT, intérieur cuir, toit panoramique et assistance de conduite avancée.',
    features: ['Toit panoramique', 'Sièges chauffants', 'Caméra 360°', 'Régulateur adaptatif'],
  },
  {
    id: 2,
    marque: 'Renault',
    modele: 'Clio V',
    prix: 16500,
    annee: 2023,
    carburant: 'Essence',
    kilometrage: 22000,
    puissance: '90 ch',
    transmission: 'Manuelle',
    couleur: 'Blanc Nacré',
    gradient: 'linear-gradient(135deg, #a8c8e8 0%, #6892b4 100%)',
    icon: '🚗',
    description: 'Citadine polyvalente en parfait état. Économique, agile et bien équipée pour un usage quotidien.',
    features: ['Climatisation auto', 'Écran 10"', 'Keyless Entry', 'Apple CarPlay'],
  },
  {
    id: 3,
    marque: 'Citroën',
    modele: 'C5 X',
    prix: 38200,
    annee: 2024,
    carburant: 'Hybride',
    kilometrage: 15000,
    puissance: '180 ch',
    transmission: 'Automatique',
    couleur: 'Bleu Céleste',
    gradient: 'linear-gradient(135deg, #1a3a6e 0%, #2980b9 100%)',
    icon: '🚙',
    description: 'Berline fastback hybride rechargeable. Design avant-gardiste et confort exceptionnel avec autonomie électrique de 50 km.',
    features: ['Hybride rechargeable', 'Suspension hydraulique', 'Massage siège', 'HUD'],
  },
  {
    id: 4,
    marque: 'BMW',
    modele: 'Série 3',
    prix: 42900,
    annee: 2023,
    carburant: 'Diesel',
    kilometrage: 35000,
    puissance: '190 ch',
    transmission: 'Automatique',
    couleur: 'Noir Saphir',
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    icon: '🏎️',
    description: 'La référence des berlines sport. Tenue de route exemplaire, moteur puissant et technologie BMW ConnectedDrive.',
    features: ['BMW ConnectedDrive', 'M Sport', 'Head-Up Display', 'Parking automatique'],
  },
  {
    id: 5,
    marque: 'Mercedes',
    modele: 'Classe A',
    prix: 33500,
    annee: 2022,
    carburant: 'Essence',
    kilometrage: 40000,
    puissance: '136 ch',
    transmission: 'Automatique',
    couleur: 'Argent Polaire',
    gradient: 'linear-gradient(135deg, #757f9a 0%, #d7dde8 100%)',
    icon: '🚘',
    description: 'Compacte premium avec l\'interface MBUX révolutionnaire. Finition irréprochable et équipements haut de gamme.',
    features: ['MBUX avec IA', 'Toit panoramique', 'Pack AMG Line', 'Caméra 360°'],
  },
  {
    id: 6,
    marque: 'Volkswagen',
    modele: 'Golf 8',
    prix: 28700,
    annee: 2023,
    carburant: 'Essence',
    kilometrage: 28000,
    puissance: '150 ch',
    transmission: 'DSG7',
    couleur: 'Rouge Tornado',
    gradient: 'linear-gradient(135deg, #8b0000 0%, #c0392b 100%)',
    icon: '🚗',
    description: 'La référence de la compacte européenne. Technologie TSI Evo, cockpit numérique et connectivité complète.',
    features: ['IQ.Drive', 'Cockpit numérique', 'Lane Assist', 'CarPlay/Android Auto'],
  },
  {
    id: 7,
    marque: 'Audi',
    modele: 'A4',
    prix: 39500,
    annee: 2024,
    carburant: 'Diesel',
    kilometrage: 18000,
    puissance: '163 ch',
    transmission: 'S tronic',
    couleur: 'Gris Quantum',
    gradient: 'linear-gradient(135deg, #434343 0%, #000000 100%)',
    icon: '🏎️',
    description: 'Berline haut de gamme avec technologie TDI ultra-efficiente. Finition S Line, Virtual Cockpit et Audi connect.',
    features: ['Virtual Cockpit', 'S Line', 'Matrix LED', 'Audi Connect'],
  },
  {
    id: 8,
    marque: 'Tesla',
    modele: 'Model 3',
    prix: 41900,
    annee: 2023,
    carburant: 'Électrique',
    kilometrage: 25000,
    puissance: '283 ch',
    transmission: 'Automatique',
    couleur: 'Blanc Nacré',
    gradient: 'linear-gradient(135deg, #e0e0e0 0%, #bdbdbd 100%)',
    icon: '⚡',
    description: 'Berline électrique la plus vendue d\'Europe. Autonomie 500+ km, Autopilot, Over-the-Air updates et coût d\'usage minimal.',
    features: ['Autopilot', '500 km autonomie', 'Supercharge V3', 'Full Self-Driving'],
  },
  {
    id: 9,
    marque: 'Dacia',
    modele: 'Sandero',
    prix: 12900,
    annee: 2024,
    carburant: 'GPL',
    kilometrage: 8000,
    puissance: '100 ch',
    transmission: 'Manuelle',
    couleur: 'Vert Cactus',
    gradient: 'linear-gradient(135deg, #556b2f 0%, #8bc34a 100%)',
    icon: '🚗',
    description: 'Champion du rapport qualité-prix. Moteur bi-carburant ECO-G économique, fiabilité prouvée et garantie constructeur.',
    features: ['Bi-carburant GPL', 'Eco Mode', 'Caméra recul', 'Écran 8"'],
  },
];

/* ============================================================
   STATE
   ============================================================ */

const state = {
  cars: [...CARS],
  filtered: [...CARS],
  filters: {
    marque: '',
    carburant: '',
    annee: '',
    prixMax: 45000,
  },
  sort: 'default',
  favorites: new Set(),
};

/* ============================================================
   UTILITIES
   ============================================================ */

function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR').format(price) + ' €';
}

function formatKm(km) {
  return new Intl.NumberFormat('fr-FR').format(km) + ' km';
}

function fuelBadgeClass(carburant) {
  const map = {
    'Diesel':     'diesel',
    'Essence':    'essence',
    'Hybride':    'hybride',
    'Électrique': 'electrique',
    'GPL':        'gpl',
  };
  return map[carburant] || 'essence';
}

function fuelIcon(carburant) {
  const map = {
    'Diesel':     '⛽',
    'Essence':    '⛽',
    'Hybride':    '🔋',
    'Électrique': '⚡',
    'GPL':        '🌿',
  };
  return map[carburant] || '⛽';
}

/* ============================================================
   FILTER & SORT
   ============================================================ */

function applyFilters() {
  const { marque, carburant, annee, prixMax } = state.filters;

  state.filtered = state.cars.filter(car => {
    if (marque    && car.marque    !== marque)    return false;
    if (carburant && car.carburant !== carburant) return false;
    if (annee     && car.annee     < parseInt(annee)) return false;
    if (car.prix > prixMax) return false;
    return true;
  });

  applySort();
}

function applySort() {
  const sorted = [...state.filtered];

  switch (state.sort) {
    case 'prix-asc':
      sorted.sort((a, b) => a.prix - b.prix);
      break;
    case 'prix-desc':
      sorted.sort((a, b) => b.prix - a.prix);
      break;
    case 'annee':
      sorted.sort((a, b) => b.annee - a.annee);
      break;
    case 'km':
      sorted.sort((a, b) => a.kilometrage - b.kilometrage);
      break;
    default:
      break;
  }

  state.filtered = sorted;
  renderCars();
}

/* ============================================================
   RENDER
   ============================================================ */

function renderCars() {
  const grid  = document.getElementById('carsGrid');
  const empty = document.getElementById('catalogueEmpty');
  const count = document.getElementById('resultCount');

  const cars = state.filtered;

  count.textContent = `${cars.length} véhicule${cars.length > 1 ? 's' : ''} trouvé${cars.length > 1 ? 's' : ''}`;

  if (cars.length === 0) {
    grid.innerHTML  = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';

  grid.innerHTML = cars.map((car, index) => {
    const isFav = state.favorites.has(car.id);
    const delay = Math.min(index * 0.07, 0.5);
    return `
      <article class="car__card reveal" style="animation-delay:${delay}s" data-id="${car.id}">
        <div class="car__image">
          <div class="car__image-placeholder" style="background:${car.gradient}">
            <span class="car__image-icon">${car.icon}</span>
            <span class="car__image-brand">${car.marque}</span>
          </div>
          <span class="car__badge car__badge--${fuelBadgeClass(car.carburant)}">${car.carburant}</span>
          <button
            class="car__fav${isFav ? ' car__fav--active' : ''}"
            data-id="${car.id}"
            aria-label="${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
            title="${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
          >${isFav ? '❤️' : '🤍'}</button>
        </div>
        <div class="car__body">
          <div class="car__header">
            <h3 class="car__name">${car.marque} ${car.modele}</h3>
            <span class="car__year">${car.annee}</span>
          </div>
          <div class="car__specs">
            <span class="car__spec"><span class="car__spec-icon">${fuelIcon(car.carburant)}</span>${car.carburant}</span>
            <span class="car__spec"><span class="car__spec-icon">📍</span>${formatKm(car.kilometrage)}</span>
            <span class="car__spec"><span class="car__spec-icon">⚙️</span>${car.puissance}</span>
            <span class="car__spec"><span class="car__spec-icon">🔄</span>${car.transmission}</span>
          </div>
          <div class="car__footer">
            <div>
              <div class="car__price">${formatPrice(car.prix)}</div>
              <div class="car__price-sub">Prix TTC</div>
            </div>
            <button class="btn btn--card" data-modal="${car.id}">Voir détails</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Re-bind events for newly rendered cards
  bindCardEvents();

  // Trigger scroll reveal for new cards
  setTimeout(checkReveal, 50);
}

/* ============================================================
   CARD EVENTS
   ============================================================ */

function bindCardEvents() {
  // Favorite buttons
  document.querySelectorAll('.car__fav').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        btn.innerHTML = '🤍';
        btn.classList.remove('car__fav--active');
        btn.setAttribute('aria-label', 'Ajouter aux favoris');
      } else {
        state.favorites.add(id);
        btn.innerHTML = '❤️';
        btn.classList.add('car__fav--active');
        btn.setAttribute('aria-label', 'Retirer des favoris');
        // Small heart pulse animation
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => { btn.style.transform = ''; }, 200);
      }
    });
  });

  // Detail buttons → modal
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.modal);
      openModal(id);
    });
  });
}

/* ============================================================
   MODAL
   ============================================================ */

function openModal(carId) {
  const car   = CARS.find(c => c.id === carId);
  if (!car) return;

  const modal = document.getElementById('carModal');
  const body  = document.getElementById('modalBody');

  body.innerHTML = `
    <div class="modal__car-image" style="background:${car.gradient}">
      <span style="font-size:4rem">${car.icon}</span>
    </div>
    <div class="modal__car-name">${car.marque} ${car.modele}</div>
    <div class="modal__car-price">${formatPrice(car.prix)}</div>

    <div class="modal__specs-grid">
      <div class="modal__spec-item">
        <span class="modal__spec-label">Année</span>
        <span class="modal__spec-value">${car.annee}</span>
      </div>
      <div class="modal__spec-item">
        <span class="modal__spec-label">Kilométrage</span>
        <span class="modal__spec-value">${formatKm(car.kilometrage)}</span>
      </div>
      <div class="modal__spec-item">
        <span class="modal__spec-label">Carburant</span>
        <span class="modal__spec-value">${fuelIcon(car.carburant)} ${car.carburant}</span>
      </div>
      <div class="modal__spec-item">
        <span class="modal__spec-label">Puissance</span>
        <span class="modal__spec-value">⚙️ ${car.puissance}</span>
      </div>
      <div class="modal__spec-item">
        <span class="modal__spec-label">Transmission</span>
        <span class="modal__spec-value">🔄 ${car.transmission}</span>
      </div>
      <div class="modal__spec-item">
        <span class="modal__spec-label">Couleur</span>
        <span class="modal__spec-value">🎨 ${car.couleur}</span>
      </div>
    </div>

    <p style="color:#6b7280;font-size:.92rem;line-height:1.65;margin-bottom:1.25rem">${car.description}</p>

    <div style="margin-bottom:1.5rem">
      <p style="font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#9ca3af;margin-bottom:.6rem">Équipements</p>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem">
        ${car.features.map(f => `<span style="background:#eef0f8;border-radius:6px;padding:.3em .8em;font-size:.82rem;color:#374151;font-weight:500">✓ ${f}</span>`).join('')}
      </div>
    </div>

    <div style="display:flex;gap:.75rem;flex-wrap:wrap">
      <a href="#contact" class="btn btn--primary" onclick="closeModal()" style="flex:1;min-width:140px">
        Nous contacter
      </a>
      <a href="tel:+33123456789" class="btn btn--ghost" style="flex:1;min-width:140px">
        📞 Appeler
      </a>
    </div>
  `;

  modal.classList.add('modal--open');
  document.body.style.overflow = 'hidden';

  // Set voiture dropdown in contact form
  const voitureSelect = document.getElementById('voiture');
  if (voitureSelect) {
    const optionValue = `${car.marque} ${car.modele}`;
    for (const opt of voitureSelect.options) {
      if (opt.value === optionValue) {
        voitureSelect.value = optionValue;
        break;
      }
    }
  }
}

function closeModal() {
  const modal = document.getElementById('carModal');
  modal.classList.remove('modal--open');
  document.body.style.overflow = '';
}

function initModal() {
  const modal   = document.getElementById('carModal');
  const overlay = document.getElementById('modalOverlay');
  const btnClose= document.getElementById('modalClose');

  btnClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('modal--open')) {
      closeModal();
    }
  });
}

/* ============================================================
   FILTERS — DOM bindings
   ============================================================ */

function initFilters() {
  const filterMarque    = document.getElementById('filterMarque');
  const filterCarburant = document.getElementById('filterCarburant');
  const filterAnnee     = document.getElementById('filterAnnee');
  const filterPrix      = document.getElementById('filterPrix');
  const priceDisplay    = document.getElementById('priceDisplay');
  const filterReset     = document.getElementById('filterReset');
  const sortBy          = document.getElementById('sortBy');
  const resetFromEmpty  = document.getElementById('resetFromEmpty');

  function updatePriceSlider() {
    const min = 5000, max = 45000;
    const val = parseInt(filterPrix.value);
    const pct = ((val - min) / (max - min)) * 100;
    filterPrix.style.setProperty('--range-pct', pct + '%');
    priceDisplay.textContent = formatPrice(val);
    state.filters.prixMax = val;
  }

  filterMarque.addEventListener('change', () => {
    state.filters.marque = filterMarque.value;
    applyFilters();
  });

  filterCarburant.addEventListener('change', () => {
    state.filters.carburant = filterCarburant.value;
    applyFilters();
  });

  filterAnnee.addEventListener('change', () => {
    state.filters.annee = filterAnnee.value;
    applyFilters();
  });

  filterPrix.addEventListener('input', () => {
    updatePriceSlider();
    applyFilters();
  });

  sortBy.addEventListener('change', () => {
    state.sort = sortBy.value;
    applySort();
  });

  function resetFilters() {
    filterMarque.value    = '';
    filterCarburant.value = '';
    filterAnnee.value     = '';
    filterPrix.value      = 45000;
    sortBy.value          = 'default';
    state.filters         = { marque: '', carburant: '', annee: '', prixMax: 45000 };
    state.sort            = 'default';
    updatePriceSlider();
    applyFilters();
  }

  filterReset.addEventListener('click', resetFilters);
  if (resetFromEmpty) resetFromEmpty.addEventListener('click', resetFilters);

  // Init slider display
  updatePriceSlider();
}

/* ============================================================
   CONTACT FORM
   ============================================================ */

function initContactForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const formSuccess= document.getElementById('formSuccess');

  if (!form) return;

  function validate() {
    let valid = true;

    // Nom
    const nom = document.getElementById('nom');
    const nomErr = document.getElementById('nomError');
    if (!nom.value.trim() || nom.value.trim().length < 2) {
      nomErr.textContent = 'Veuillez entrer votre nom complet.';
      nom.classList.add('form__input--error');
      valid = false;
    } else {
      nomErr.textContent = '';
      nom.classList.remove('form__input--error');
      nom.classList.add('form__input--valid');
    }

    // Email
    const email = document.getElementById('email');
    const emailErr = document.getElementById('emailError');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value.trim())) {
      emailErr.textContent = 'Veuillez entrer une adresse email valide.';
      email.classList.add('form__input--error');
      valid = false;
    } else {
      emailErr.textContent = '';
      email.classList.remove('form__input--error');
      email.classList.add('form__input--valid');
    }

    // Message
    const message = document.getElementById('message');
    const messageErr = document.getElementById('messageError');
    if (!message.value.trim() || message.value.trim().length < 10) {
      messageErr.textContent = 'Votre message doit contenir au moins 10 caractères.';
      message.classList.add('form__input--error');
      valid = false;
    } else {
      messageErr.textContent = '';
      message.classList.remove('form__input--error');
      message.classList.add('form__input--valid');
    }

    // RGPD
    const rgpd = document.getElementById('rgpd');
    const rgpdErr = document.getElementById('rgpdError');
    if (!rgpd.checked) {
      rgpdErr.textContent = 'Veuillez accepter la politique de confidentialité.';
      valid = false;
    } else {
      rgpdErr.textContent = '';
    }

    return valid;
  }

  // Live validation
  ['nom', 'email', 'message'].forEach(id => {
    document.getElementById(id).addEventListener('blur', () => validate());
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate async submission
    const btnText   = submitBtn.querySelector('.btn__text');
    const btnLoader = submitBtn.querySelector('.btn__loader');
    btnText.style.display   = 'none';
    btnLoader.style.display = 'inline';
    submitBtn.disabled = true;

    setTimeout(() => {
      btnText.style.display   = 'inline';
      btnLoader.style.display = 'none';
      submitBtn.disabled = false;
      formSuccess.style.display = 'block';
      form.reset();
      // Remove valid states
      form.querySelectorAll('.form__input--valid').forEach(el => el.classList.remove('form__input--valid'));
      setTimeout(() => { formSuccess.style.display = 'none'; }, 6000);
    }, 1500);
  });
}

/* ============================================================
   NAVIGATION — sticky + mobile toggle
   ============================================================ */

function initNavigation() {
  const header    = document.getElementById('header');
  const toggle    = document.getElementById('navToggle');
  const menu      = document.getElementById('navMenu');
  const navLinks  = document.querySelectorAll('.nav__link');

  // Sticky on scroll
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 40) {
          header.classList.add('header--scrolled');
        } else {
          header.classList.remove('header--scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  // Mobile toggle
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('nav__menu--open');
    toggle.setAttribute('aria-expanded', isOpen);
    // Animate hamburger → X
    const spans = toggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('nav__menu--open');
      toggle.setAttribute('aria-expanded', false);
      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (menu.classList.contains('nav__menu--open')
      && !menu.contains(e.target)
      && !toggle.contains(e.target)) {
      menu.classList.remove('nav__menu--open');
    }
  });
}

/* ============================================================
   SCROLL TO TOP
   ============================================================ */

function initScrollTop() {
  const btn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('scroll-top--visible');
    } else {
      btn.classList.remove('scroll-top--visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================================ */

function checkReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.revealed)');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('revealed');
    }
  });
}

function initReveal() {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    // Fallback for old browsers
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
  }
}

function markRevealable() {
  // Static sections
  document.querySelectorAll('.avantage__card, .temoignage__card, .contact__info, .contact__form-wrapper, .section__header').forEach((el, i) => {
    el.classList.add('reveal');
    if (i % 3 === 1) el.classList.add('reveal--delay-1');
    if (i % 3 === 2) el.classList.add('reveal--delay-2');
  });
}

/* ============================================================
   HERO — smooth CTA link
   ============================================================ */

function initHeroLink() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = document.getElementById('header').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ============================================================
   ACTIVE NAV LINK (highlight current section)
   ============================================================ */

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__link[href^="#"]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('nav__link--active'));
        const active = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('nav__link--active');
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ============================================================
   INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Render catalogue
  renderCars();

  // Bind modules
  initFilters();
  initModal();
  initContactForm();
  initNavigation();
  initScrollTop();
  initHeroLink();

  // Scroll reveal
  markRevealable();
  setTimeout(() => {
    initReveal();
    checkReveal();
  }, 100);

  // Active nav on scroll
  if ('IntersectionObserver' in window) {
    initActiveNav();
  }

  // Expose closeModal globally (used in modal HTML)
  window.closeModal = closeModal;

  console.info('%c🚗 AutoFrance Premium', 'color:#d4a853;font-size:1.2rem;font-weight:bold');
  console.info('Site chargé avec succès. %d véhicules disponibles.', CARS.length);
});
