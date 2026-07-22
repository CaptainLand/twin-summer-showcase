const header = document.querySelector('[data-header]');
const navToggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');

const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const setNavOpen = (open) => {
  if (!navToggle || !nav) return;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  nav.classList.toggle('is-open', open);
};

navToggle?.addEventListener('click', () => {
  setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setNavOpen(false));
});

const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -45px' },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const dialog = document.querySelector('[data-lightbox-dialog]');
const lightboxImage = document.querySelector('[data-lightbox-image]');
const lightboxCaption = document.querySelector('[data-lightbox-caption]');
const lightboxCount = document.querySelector('[data-lightbox-count]');
const lightboxClose = document.querySelector('[data-lightbox-close]');
const lightboxPrev = document.querySelector('[data-lightbox-prev]');
const lightboxNext = document.querySelector('[data-lightbox-next]');
const galleryItems = [...document.querySelectorAll('[data-lightbox]')];
let activeIndex = 0;

const renderLightbox = () => {
  const item = galleryItems[activeIndex];
  if (!item || !lightboxImage || !lightboxCaption || !lightboxCount) return;
  const preview = item.querySelector('img');
  lightboxImage.src = item.dataset.lightbox;
  lightboxImage.alt = preview?.alt || '';
  lightboxCaption.textContent = item.dataset.caption || '';
  lightboxCount.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}`;
};

const openLightbox = (index) => {
  if (!dialog) return;
  activeIndex = index;
  renderLightbox();
  document.body.classList.add('lightbox-open');
  dialog.showModal();
};

const closeLightbox = () => {
  if (!dialog) return;
  dialog.close();
  document.body.classList.remove('lightbox-open');
  galleryItems[activeIndex]?.focus();
};

const moveLightbox = (direction) => {
  activeIndex = (activeIndex + direction + galleryItems.length) % galleryItems.length;
  renderLightbox();
};

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => openLightbox(index));
});

lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => moveLightbox(-1));
lightboxNext?.addEventListener('click', () => moveLightbox(1));

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) closeLightbox();
});

dialog?.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeLightbox();
});

window.addEventListener('keydown', (event) => {
  if (!dialog?.open) return;
  if (event.key === 'ArrowLeft') moveLightbox(-1);
  if (event.key === 'ArrowRight') moveLightbox(1);
});
