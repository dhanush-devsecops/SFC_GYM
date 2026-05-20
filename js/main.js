/* ── Sticky Navbar ── */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ── Mobile Menu Toggle ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });
}

function closeMenu() {
  if (hamburger && mobileMenu) {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  }
}

/* ── Scroll Reveal System ── */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length > 0) {
  const observer  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
}

/* ── Highlight Nav Link on Scroll ── */
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

if (sections.length > 0 && navLinks.length > 0) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href && href.startsWith('#')) {
            link.style.color = href === `#${id}` ? 'var(--white)' : '';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => navObserver.observe(s));
}

/* ── BMR Fitness Calculator Engine ── */
function runGymEngineCalculation() {
  const w = parseFloat(document.getElementById('gymWeight').value);
  const h = parseFloat(document.getElementById('gymHeight').value);
  const a = parseFloat(document.getElementById('gymAge').value);
  const g = document.getElementById('gymGender').value;

  if (!w || !h || !a) {
    alert('Please enter layout numeric fields metrics completely.');
    return;
  }

  let profileBMR = 0;
  if (g === 'male') {
    profileBMR = 88.362 + (13.397 * w) + (4.799 * h) - (5.677 * a);
  } else {
    profileBMR = 447.593 + (9.247 * w) + (3.098 * h) - (4.330 * a);
  }

  const activeMaintenanceKcal = profileBMR * 1.375;

  document.getElementById('renderBMR').textContent = Math.round(profileBMR).toLocaleString();
  document.getElementById('renderMaintenance').textContent = Math.round(activeMaintenanceKcal).toLocaleString();
}