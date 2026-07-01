/* ================================================
   VARANDA RESTAURANTE — script.js
   ================================================
   1. Nav: efeito scroll
   2. Nav: menu mobile (toggle + overlay)
   3. Scroll reveal (IntersectionObserver)
   4. Active link no scroll
   5. Toast ilustrativo
   ================================================ */


/* ─── 1. NAV: EFEITO SCROLL ───────────────────── */

const nav = document.getElementById('nav');

function updateNav() {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();


/* ─── 2. NAV: MENU MOBILE ─────────────────────── */

const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

const overlay = document.createElement('div');
overlay.classList.add('nav__overlay');
document.body.appendChild(overlay);

function openMenu() {
  navToggle.classList.add('open');
  navLinks.classList.add('open');
  overlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
  navToggle.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  navToggle.classList.remove('open');
  navLinks.classList.remove('open');
  overlay.classList.remove('visible');
  document.body.style.overflow = '';
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  navLinks.classList.contains('open') ? closeMenu() : openMenu();
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

overlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    closeMenu();
  }
});


/* ─── 3. SCROLL REVEAL ────────────────────────── */

const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ─── 4. ACTIVE LINK NO SCROLL ────────────────── */

const sections    = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav__links a[href^="#"]');

const activeLinkObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        allNavLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${entry.target.id}`);
        });
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach(section => activeLinkObserver.observe(section));


/* ─── 5. TOAST ILUSTRATIVO ────────────────────── */

let toastTimer = null;

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = msg;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
