/* =========================================================
   Friends Corner — interactions
   ========================================================= */

(() => {
  'use strict';

  /* ---------- Year in footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky nav scroll state ---------- */
  const nav = document.getElementById('nav');
  const setNavState = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  setNavState();
  window.addEventListener('scroll', setNavState, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('.nav__toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  const setMenu = (open) => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
      mobileMenu.hidden = false;
      requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenu.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => { mobileMenu.hidden = true; }, 300);
    }
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      setMenu(open);
    });
  }
  mobileLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Smooth anchor scroll w/ offset for sticky nav ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = (nav?.offsetHeight ?? 72) + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contactForm');
  const successEl = document.getElementById('contactSuccess');

  const validators = {
    'cf-name': {
      test: (v) => v.trim().length >= 2,
      message: 'Please tell us your name.'
    },
    'cf-email': {
      test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      message: 'Please enter a valid email address.'
    },
    'cf-phone': {
      test: (v) => v.trim() === '' || /^[+\d\s()-]{7,}$/.test(v.trim()),
      message: 'Please enter a valid phone number.'
    },
    'cf-message': {
      test: (v) => v.trim().length >= 8,
      message: 'A few words help us help you.'
    }
  };

  const setFieldError = (input, message) => {
    const wrapper = input.closest('.field');
    const err = wrapper.querySelector('.field__error');
    if (message) {
      wrapper.classList.add('field--error');
      err.textContent = message;
      input.setAttribute('aria-invalid', 'true');
    } else {
      wrapper.classList.remove('field--error');
      err.textContent = '';
      input.removeAttribute('aria-invalid');
    }
  };

  const validateField = (input) => {
    const v = validators[input.id];
    if (!v) return true;
    const ok = v.test(input.value);
    setFieldError(input, ok ? '' : v.message);
    return ok;
  };

  if (form) {
    form.querySelectorAll('input, textarea').forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.closest('.field')?.classList.contains('field--error')) {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let allOk = true;
      form.querySelectorAll('input, textarea').forEach((input) => {
        if (!validateField(input)) allOk = false;
      });
      if (!allOk) {
        form.querySelector('.field--error input, .field--error textarea')?.focus();
        return;
      }

      /* TODO: wire to Formspree / Netlify Forms / your endpoint.
         For now: simulate a successful submission. */
      successEl.hidden = false;
      form.reset();
      successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { successEl.hidden = true; }, 6000);
    });
  }

  /* ---------- Subtle parallax on hero image ---------- */
  const heroImg = document.querySelector('.hero__media img');
  if (heroImg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroImg.style.transform = `translateY(${y * 0.18}px) scale(1.02)`;
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Google Reviews (Places API) ----------
     To activate live Google reviews:
       1. Get an API key from https://console.cloud.google.com (enable "Places API")
       2. Find your Place ID at https://developers.google.com/maps/documentation/places/web-service/place-id
       3. Fill the two constants below
       4. Restrict the API key to your domain in the Cloud Console (security!)
  ---------------------------------------------- */
  const GOOGLE_API_KEY = '';   // <-- paste your key here
  const GOOGLE_PLACE_ID = '';  // <-- paste your Place ID here

  const reviewsMount = document.getElementById('googleReviews');
  if (reviewsMount && GOOGLE_API_KEY && GOOGLE_PLACE_ID) {
    /* Note: direct browser call to the Places API is blocked by CORS, so route through
       a Google Apps Script proxy, a Cloudflare Worker, or your own backend. The fetch
       below assumes that proxy exists at /api/google-reviews and returns the raw
       Places "result.reviews" array. */
    fetch(`/api/google-reviews?placeId=${encodeURIComponent(GOOGLE_PLACE_ID)}`)
      .then((r) => r.ok ? r.json() : Promise.reject(r.status))
      .then((reviews) => {
        if (!Array.isArray(reviews) || reviews.length === 0) return;
        reviewsMount.innerHTML = reviews.slice(0, 6).map((rev) => `
          <figure class="review review--google">
            <div class="review__stars" aria-label="${rev.rating} out of 5 stars">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</div>
            <blockquote><p>${escapeHtml(rev.text).slice(0, 280)}${rev.text.length > 280 ? '…' : ''}</p></blockquote>
            <figcaption>
              <strong>${escapeHtml(rev.author_name)}</strong>
              <span>${rev.relative_time_description} · via Google</span>
            </figcaption>
          </figure>
        `).join('');
        reviewsMount.hidden = false;
        reviewsMount.setAttribute('data-loaded', 'true');
      })
      .catch(() => { /* silently fall back to the static testimonials above */ });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- Active nav-link tracking ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__menu a');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const linkMap = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      linkMap.set(id, link);
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = linkMap.get(entry.target.id);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.removeAttribute('data-active'));
            link.setAttribute('data-active', 'true');
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => sectionObserver.observe(s));
  }
})();
