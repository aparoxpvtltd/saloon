/* ============================================
   LUMIÈRE SALON — JAVASCRIPT
   ============================================ */

// ============ NAVBAR SCROLL ============
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============ ACTIVE NAV LINK ============
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const setActiveLink = () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop <= 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', setActiveLink);

// ============ HAMBURGER MENU ============
const hamburger = document.getElementById('hamburger');
const mobileDrawer = document.getElementById('mobile-drawer');

hamburger.addEventListener('click', () => {
  mobileDrawer.classList.toggle('open');
  // Animate hamburger
  const spans = hamburger.querySelectorAll('span');
  if (mobileDrawer.classList.contains('open')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close drawer on mobile link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// Close drawer on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileDrawer.contains(e.target)) {
    mobileDrawer.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// ============ SERVICES TABS ============
const tabBtns = document.querySelectorAll('.tab-btn');
const servicePanels = document.querySelectorAll('.service-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetTab = btn.dataset.tab;

    // Update buttons
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update panels
    servicePanels.forEach(panel => {
      panel.classList.remove('active');
      if (panel.dataset.panel === targetTab) {
        panel.classList.add('active');
      }
    });
  });
});

// ============ TESTIMONIAL SLIDER ============
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('slider-prev');
const nextBtn = document.getElementById('slider-next');

let currentSlide = 0;
let autoSlideInterval;

const goToSlide = (index) => {
  testimonialCards.forEach(card => card.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  currentSlide = (index + testimonialCards.length) % testimonialCards.length;
  testimonialCards[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
};

const startAutoSlide = () => {
  autoSlideInterval = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 5000);
};

const stopAutoSlide = () => {
  clearInterval(autoSlideInterval);
};

prevBtn.addEventListener('click', () => {
  stopAutoSlide();
  goToSlide(currentSlide - 1);
  startAutoSlide();
});

nextBtn.addEventListener('click', () => {
  stopAutoSlide();
  goToSlide(currentSlide + 1);
  startAutoSlide();
});

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    stopAutoSlide();
    goToSlide(i);
    startAutoSlide();
  });
});

// Initialize slider
goToSlide(0);
startAutoSlide();

// ============ SCROLL REVEAL ============
const revealElements = document.querySelectorAll(
  '.service-card, .team-card, .gallery-item, .info-card, .feature-item, .about-img-main, .about-img-side'
);

revealElements.forEach(el => {
  el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// Observe section headers too
document.querySelectorAll('.section-header, .about-content, .about-visuals, .hero-stats').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ============ CONTACT FORM ============
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !phone) {
    // Highlight empty required fields
    if (!name) {
      document.getElementById('name').style.borderColor = '#ef4444';
      setTimeout(() => {
        document.getElementById('name').style.borderColor = '';
      }, 2000);
    }
    if (!phone) {
      document.getElementById('phone').style.borderColor = '#ef4444';
      setTimeout(() => {
        document.getElementById('phone').style.borderColor = '';
      }, 2000);
    }
    return;
  }

  // Show loading state
  const submitBtn = document.getElementById('btn-submit');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = '⏳ Booking...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';

  setTimeout(() => {
    contactForm.style.display = 'none';
    formSuccess.style.display = 'flex';
    formSuccess.style.flexDirection = 'column';
    formSuccess.style.alignItems = 'center';
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    submitBtn.style.opacity = '';
    contactForm.reset();
  }, 1200);
});

// Restore border on input focus
document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea').forEach(el => {
  el.addEventListener('focus', () => {
    el.style.borderColor = '';
  });
});

// ============ SMOOTH SCROLL FOR ALL ANCHOR LINKS ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ============ GALLERY LIGHTBOX (simple) ============
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const tag = item.querySelector('.gallery-tag');

    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
      position:fixed; inset:0; background:rgba(0,0,0,0.92);
      z-index:9999; display:flex; align-items:center;
      justify-content:center; cursor:zoom-out;
      animation: fade-in-lb 0.3s ease;
      padding: 20px;
    `;

    const style = document.createElement('style');
    style.textContent = `@keyframes fade-in-lb { from { opacity:0; } to { opacity:1; } }`;
    document.head.appendChild(style);

    const imgEl = document.createElement('img');
    imgEl.src = img.src;
    imgEl.alt = img.alt;
    imgEl.style.cssText = `
      max-width:min(900px, 95vw);
      max-height:90vh;
      object-fit:contain;
      border-radius:12px;
      box-shadow: 0 24px 80px rgba(0,0,0,0.8);
    `;

    const caption = document.createElement('p');
    caption.textContent = tag ? tag.textContent : '';
    caption.style.cssText = `
      position:absolute; bottom:40px; left:50%;
      transform:translateX(-50%);
      font-size:0.82rem; letter-spacing:0.2em;
      text-transform:uppercase; color:var(--gold, #c9a84c);
      font-family:'Outfit', sans-serif; font-weight:600;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = `
      position:absolute; top:24px; right:24px;
      background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2);
      border-radius:50%; width:44px; height:44px;
      font-size:1rem; color:#fff; cursor:pointer;
      transition:0.2s; font-family:'Outfit', sans-serif;
    `;
    closeBtn.onmouseover = () => { closeBtn.style.background = 'rgba(201,168,76,0.3)'; };
    closeBtn.onmouseleave = () => { closeBtn.style.background = 'rgba(255,255,255,0.1)'; };

    lightbox.appendChild(imgEl);
    lightbox.appendChild(caption);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);

    const closeLightbox = () => {
      lightbox.style.opacity = '0';
      lightbox.style.transition = '0.2s';
      setTimeout(() => {
        lightbox.remove();
        style.remove();
      }, 200);
    };

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === closeBtn) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape') {
        closeLightbox();
        document.removeEventListener('keydown', onKey);
      }
    });
  });
});

// ============ COUNTER ANIMATION ============
const statNums = document.querySelectorAll('.stat-num');

const animateCounter = (el) => {
  const text = el.textContent;
  const num = parseInt(text.replace(/\D/g, ''));
  const suffix = text.replace(/[\d]/g, '');
  let start = 0;
  const duration = 2000;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * num) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => counterObserver.observe(el));

// ============ PAGE LOAD TRANSITION ============
document.body.style.opacity = '0';
window.addEventListener('load', () => {
  document.body.style.transition = 'opacity 0.6s ease';
  document.body.style.opacity = '1';
});
