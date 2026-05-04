/* ===== Theme Toggle ===== */
function toggleMode() {
  const html = document.documentElement;
  const btn = document.getElementById('themeToggle');
  html.classList.toggle('light');
  const isLight = html.classList.contains('light');
  btn.textContent = isLight ? '🌙' : '☀️';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Initialize theme button text
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.textContent = document.documentElement.classList.contains('light') ? '🌙' : '☀️';
  }
});

/* ===== Navbar Scroll Effect ===== */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

/* ===== Scroll Animations (Intersection Observer) ===== */
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  
  // Add reveal class to all sections to prepare for animation
  sections.forEach(sec => sec.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  sections.forEach(sec => observer.observe(sec));
});

/* ===== Active Nav Link on Scroll ===== */
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current || (current === 'courses' && href === '#projects')) {
        link.classList.add('active');
      }
    });
  });
});

/* ===== Mobile Nav ===== */
function openMobileNav() {
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeMobileNav() {
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#mobileNav a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });
});

/* ===== Smooth Scroll for anchor links ===== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

/* ===== Counter Animation ===== */
let countersAnimated = false;
function animateCounters() {
  if (countersAnimated) return;
  countersAnimated = true;
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current) + suffix;
    }, 16);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
      }
    }, { threshold: 0.3 });
    obs.observe(heroSection);
  }
});

/* ===== Contact Form (Frontend Only) ===== */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      const origText = btn.textContent;
      const successMsg = (window.translations && window.translations[document.documentElement.lang || 'ar'] && window.translations[document.documentElement.lang || 'ar'].form_success_msg) || '✓ تم الإرسال!';
      
      btn.textContent = successMsg;
      btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
      setTimeout(() => {
        btn.textContent = origText;
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }
});

/* ===== Language Switching Logic ===== */
function changeLanguage(lang) {
  const trans = window.translations;
  if (!trans || !trans[lang]) return;

  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (trans[lang][key]) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = trans[lang][key];
      } else {
        el.innerHTML = trans[lang][key];
      }
    }
  });

  // Update direction and lang attribute
  if (lang === "ar") {
    document.documentElement.dir = "rtl";
    document.documentElement.lang = "ar";
    document.body.style.fontFamily = "'Cairo', sans-serif";
  } else {
    document.documentElement.dir = "ltr";
    document.documentElement.lang = lang;
    document.body.style.fontFamily = "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  }

  localStorage.setItem("selectedLang", lang);
  const select = document.getElementById("langSelect");
  if (select) select.value = lang;
}

// Load saved language
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("selectedLang") || "ar";
  // Run once immediately if translations are ready, or retry
  if (window.translations) {
    changeLanguage(savedLang);
  } else {
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (window.translations) {
        changeLanguage(savedLang);
        clearInterval(interval);
      } else if (attempts > 50) {
        clearInterval(interval);
      }
    }, 100);
  }
});
