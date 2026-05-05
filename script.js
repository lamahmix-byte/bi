/* ========================================
   FASSOU LAMAH — PORTFOLIO JS
   ======================================== */

// ── NAVBAR SCROLL ────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── MOBILE NAV TOGGLE ────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── TYPED TEXT ANIMATION ─────────────────
const phrases = [
  'Développeur Web en devenir',
  'Étudiant passionné de code',
  'Créateur d\'interfaces modernes',
  'L2 MIAGE · Labé, Guinée',
];
let phraseIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  const current = phrases[phraseIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      setTimeout(() => { deleting = true; type(); }, 2000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(type, deleting ? 50 : 80);
}
type();

// ── SCROLL REVEAL ────────────────────────
const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseFloat(el.style.getPropertyValue('--delay')) || 0;
      setTimeout(() => el.classList.add('revealed'), delay * 1000);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObserver.observe(el));

// ── SKILL BAR ANIMATION ──────────────────
const bars = document.querySelectorAll('.skill-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.dataset.width;
      barObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });
bars.forEach(bar => barObserver.observe(bar));

// ── PHOTO PLACEHOLDER LOGIC ───────────────
const photo = document.getElementById('profilePhoto');
const placeholder = document.getElementById('photoPlaceholder');
if (photo) {
  photo.addEventListener('error', () => {
    photo.style.display = 'none';
    placeholder.style.display = 'flex';
  });
  photo.addEventListener('load', () => {
    placeholder.style.display = 'none';
    photo.style.display = 'block';
  });
  if (!photo.complete || photo.naturalWidth === 0) {
    photo.dispatchEvent(new Event('error'));
  }
}

// ── CONTACT FORM ─────────────────────────
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours…';
  setTimeout(() => {
    success.style.display = 'flex';
    form.reset();
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> Envoyer le message';
    setTimeout(() => { success.style.display = 'none'; }, 5000);
  }, 1400);
});

// ── SMOOTH ACTIVE NAV HIGHLIGHT ───────────
const sections = document.querySelectorAll('section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color = 'var(--white)';
        }
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));