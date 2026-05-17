/* ================================================================
   CHRISTINE APARTMENT HOTEL — main.js
================================================================ */

/* ---- Date & Time ---- */
function updateDateTime() {
  const now = new Date();
  const dateOptions = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
  const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Africa/Lagos' };
  const dateEl = document.getElementById('current-date');
  const timeEl = document.getElementById('current-time');
  if (dateEl) dateEl.textContent = now.toLocaleDateString('en-NG', dateOptions);
  if (timeEl) timeEl.textContent = now.toLocaleTimeString('en-NG', timeOptions);
}
updateDateTime();
setInterval(updateDateTime, 1000);


/* ---- Hero Slideshow ---- */
(function () {
  const slides = document.querySelectorAll('.hero .slide');
  if (!slides.length) return; // safely exit on pages with no hero
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  showSlide(current);
  setInterval(nextSlide, 5000);
})();


/* ---- Hamburger + Overlay ---- */
const hamburger  = document.querySelector('.hamburger');
const mainNav    = document.querySelector('.main-nav');
const navOverlay = document.getElementById('nav-overlay');

function openNav() {
  hamburger.classList.add('active');
  mainNav.classList.add('active');
  if (navOverlay) navOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  hamburger.setAttribute('aria-expanded', 'true');
}

function closeNav() {
  hamburger.classList.remove('active');
  mainNav.classList.remove('active');
  if (navOverlay) navOverlay.classList.remove('active');
  document.body.style.overflow = '';
  hamburger.setAttribute('aria-expanded', 'false');
}

if (hamburger && mainNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('active') ? closeNav() : openNav();
  });

  if (navOverlay) navOverlay.addEventListener('click', closeNav);

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });
}


/* ---- Header Shrink on Scroll ---- */
const siteHeader = document.getElementById('site-header');
if (siteHeader) {
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 60);
  });
}