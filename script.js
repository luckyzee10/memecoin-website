// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.primary-nav');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    nav.style.display = isOpen ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '64px';
    nav.style.right = '12px';
    nav.style.background = 'rgba(0,0,0,.9)';
    nav.style.padding = '12px';
    nav.style.border = '1px solid rgba(255,255,255,.15)';
    nav.style.borderRadius = '10px';
  });
}

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Intersection reveal animations
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

// Parallax collage (CSS variables to preserve rotation)
const collage = document.querySelector('.collage');
if (collage) {
  const onScroll = () => {
    const imgs = collage.querySelectorAll('.collage-img');
    const y = window.scrollY;
    imgs.forEach(img => {
      const speed = Number(img.getAttribute('data-speed') || 1);
      img.style.setProperty('--y', `${y * speed * 0.02}px`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Lightbox for gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox?.querySelector('.lightbox-img');
const lightboxClose = lightbox?.querySelector('.lightbox-close');
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightbox.removeAttribute('hidden');
  });
});
lightboxClose?.addEventListener('click', () => lightbox?.setAttribute('hidden',''));
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.setAttribute('hidden','');
});


