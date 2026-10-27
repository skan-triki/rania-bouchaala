// Rania Bouchaala — Candidature FLE
// Script : navigation mobile + smooth scroll + fade-in + navbar scroll

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const nav = document.querySelector('.nav');
  const links = document.querySelectorAll('.nav-links a');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Menu mobile ---
  if (toggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    toggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
    links.forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active') && !nav.contains(e.target)) setMenu(false);
    });
  }

  // --- Navbar scroll effect ---
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Compteur animé ---
  const statNum = document.querySelector('.stat-num');
  if (statNum && !reducedMotion && !isNaN(parseInt(statNum.textContent))) {
    const target = parseInt(statNum.textContent);
    const counterObserver = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      counterObserver.disconnect();
      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        statNum.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    counterObserver.observe(statNum);
  }

  // --- Fade-in animations with stagger ---
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    // Auto-tag elements for animation if not already tagged
    const animateContainers = document.querySelectorAll('.specs-grid, .profil-grid, .lang-grid, .contact-grid, .timeline');
    animateContainers.forEach(container => {
      const children = container.children;
      Array.from(children).forEach((child, i) => {
        if (!child.classList.contains('fade-in')) {
          child.classList.add('fade-in', `stagger-${Math.min(i + 1, 5)}`);
        }
      });
    });

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  }

  // --- Bouton formulaire loading ---
  const contactForm = document.querySelector('.contact-form');
  const submitBtn = document.getElementById('submitBtn');
  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', () => {
      submitBtn.disabled = true;
      contactForm.classList.add('form-loading');
    });
  }

  // --- Navbar active link ---
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  document.querySelectorAll('section[id], header[id]').forEach(el => sectionObserver.observe(el));
});
