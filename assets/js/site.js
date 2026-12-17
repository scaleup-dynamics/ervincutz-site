(() => {
  document.documentElement.classList.add('js');
  const phone = '38348118911';
  const currentLang = () => localStorage.getItem('ervin-cutz-language') || 'sq';

  function setLanguage(lang) {
    const chosen = lang === 'en' ? 'en' : 'sq';
    localStorage.setItem('ervin-cutz-language', chosen);
    document.documentElement.lang = chosen;
    document.querySelectorAll('[data-en][data-sq]').forEach((element) => {
      const value = element.dataset[chosen];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-sq]').forEach((element) => {
      element.placeholder = element.dataset[`placeholder${chosen === 'en' ? 'En' : 'Sq'}`] || element.placeholder;
    });
    document.querySelectorAll('[data-aria-en][data-aria-sq]').forEach((element) => {
      element.setAttribute('aria-label', element.dataset[`aria${chosen === 'en' ? 'En' : 'Sq'}`]);
    });
    document.querySelectorAll('option[data-en][data-sq]').forEach((option) => {
      option.textContent = option.dataset[chosen];
    });
    document.querySelectorAll('.lang-switch button').forEach((button) => {
      const active = button.dataset.lang === chosen;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const title = document.querySelector('title[data-title-en][data-title-sq]');
    if (title) document.title = title.dataset[`title${chosen === 'en' ? 'En' : 'Sq'}`];
    document.dispatchEvent(new CustomEvent('site-language-changed', { detail: { language: chosen } }));
  }

  document.querySelectorAll('.lang-switch button').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });
  setLanguage(currentLang());

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
      document.body.classList.toggle('menu-open', !expanded);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }));
  }

  const progress = document.querySelector('.page-progress');
  const updateProgress = () => {
    if (!progress) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? window.scrollY / total : 0;
    progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Small fade between internal page changes.
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href') || '';
    const isInternalPage = /^(index|services|lookbook|booking|studio|brothers)\.html(?:\?.*)?$/.test(href);
    if (!isInternalPage || link.target === '_blank' || link.hasAttribute('download')) return;
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.body.classList.add('is-leaving');
      window.setTimeout(() => { window.location.href = href; }, 130);
    });
  });

  // Lookbook filters.
  const filters = document.querySelectorAll('[data-filter]');
  const galleryCards = document.querySelectorAll('[data-category]');
  filters.forEach((button) => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle('active', item === button));
    galleryCards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.hidden = !matches;
    });
  }));

  // Lookbook image viewer.
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeLightbox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    document.querySelectorAll('[data-lightbox]').forEach((trigger) => trigger.addEventListener('click', () => {
      const image = trigger.querySelector('img');
      if (!image) return;
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = trigger.dataset.caption || image.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('button').focus();
    }));
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox(); });
  }

  // Booking form. This creates a request message, not a confirmed appointment.
  const bookingForm = document.querySelector('#booking-form');
  if (bookingForm) {
    const service = bookingForm.querySelector('#service');
    const date = bookingForm.querySelector('#date');
    const time = bookingForm.querySelector('#time');
    const name = bookingForm.querySelector('#name');
    const phoneField = bookingForm.querySelector('#client-phone');
    const summaryService = document.querySelector('#summary-service');
    const summaryDate = document.querySelector('#summary-date');
    const serviceNames = {
      'skin-fade': { en: 'Signature Skin Fade', sq: 'Signature Skin Fade' },
      'fade-beard': { en: 'Fade + Beard Shape', sq: 'Fade + Formësim i Mjekrës' },
      'taper': { en: 'Taper & Scissor Styling', sq: 'Taper & Stilim me Gërshërë' },
      'beard': { en: 'Beard Shape & Trim', sq: 'Formësim dhe Rregullim i Mjekrës' },
      'classic': { en: 'Classic Haircut', sq: 'Qethje Klasike' },
      'vip': { en: 'The Masterpiece Session', sq: 'Sesioni Masterpiece' },
      'consult': { en: 'Style Consultation', sq: 'Konsultim për Stil' }
    };
    const formatSummary = () => {
      const lang = currentLang();
      if (summaryService) summaryService.textContent = serviceNames[service.value]?.[lang] || (lang === 'sq' ? 'Zgjidh shërbimin' : 'Choose a service');
      if (summaryDate) summaryDate.textContent = date.value ? `${date.value}${time.value ? ` · ${time.value}` : ''}` : (lang === 'sq' ? 'Data dhe ora' : 'Date and time');
    };
    const today = new Date();
    const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    date.min = localDate;
    service.addEventListener('change', formatSummary);
    date.addEventListener('change', formatSummary);
    time.addEventListener('change', formatSummary);
    const queryService = new URLSearchParams(window.location.search).get('service');
    if (queryService) {
      const match = [...service.options].find((option) => option.value === queryService);
      if (match) service.value = queryService;
    }
    formatSummary();
    document.addEventListener('site-language-changed', formatSummary);

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!bookingForm.reportValidity()) return;
      const lang = currentLang();
      const selected = serviceNames[service.value]?.[lang] || service.value;
      const clientName = name.value.trim();
      const clientPhone = phoneField.value.trim();
      const chosenDate = date.value;
      const chosenTime = time.value;
      const note = bookingForm.querySelector('#message').value.trim();
      const message = lang === 'sq'
        ? `Përshëndetje Ervin! Dua të kërkoj një termin.\n\nEmri: ${clientName}\nShërbimi: ${selected}\nData e preferuar: ${chosenDate}\nOra e preferuar: ${chosenTime || 'Fleksibile'}\nTelefoni: ${clientPhone || 'Nuk është dhënë'}\nShënim: ${note || 'Asnjë'}\n\nJu lutem më konfirmoni nëse ky orar është i lirë.`
        : `Hi Ervin, I would like to request an appointment.\n\nName: ${clientName}\nService: ${selected}\nPreferred date: ${chosenDate}\nPreferred time: ${chosenTime || 'Flexible'}\nPhone: ${clientPhone || 'Not provided'}\nNote: ${note || 'None'}\n\nPlease confirm whether this time is available.`;
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      const status = document.querySelector('.form-status');
      if (status) {
        status.textContent = lang === 'sq'
          ? 'WhatsApp po hapet me kërkesën tuaj. Termini konfirmohet vetëm pasi Ervini të përgjigjet.'
          : 'WhatsApp is opening with your request. The appointment is confirmed only after Ervin replies.';
        status.classList.add('show');
      }
    });
  }

  // Footer copyright year.
  document.querySelectorAll('[data-year]').forEach((item) => { item.textContent = String(new Date().getFullYear()); });
})();
