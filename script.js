document.documentElement.classList.add('js');

// Mobile navigation
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
};
btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Expandable project cards
document.querySelectorAll('.more').forEach(b => {
  b.addEventListener('click', () => {
    const detail = b.nextElementSibling;
    const open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !open);
    detail.hidden = open;
  });
});

// Reveal sections and highlight the current nav link
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('#menu a');
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => spy.observe(s));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

document.getElementById('year').textContent = new Date().getFullYear();

// Show the project screenshot only if the image file exists
document.querySelectorAll('.shot').forEach(fig => {
  const img = fig.querySelector('img');
  const ok = () => fig.classList.add('loaded');
  if (img.complete && img.naturalWidth > 0) ok(); else img.addEventListener('load', ok);
});

// Close the mobile menu when the window is widened
window.matchMedia('(min-width: 821px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

// Click-to-zoom preview for the project screenshot
(() => {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const big = box.querySelector('img');
  const close = box.querySelector('.lb-close');
  let opener = null;
  const hide = () => { box.hidden = true; document.body.style.overflow = ''; if (opener) opener.focus(); };
  document.querySelectorAll('.zoom').forEach(b => b.addEventListener('click', () => {
    const img = b.querySelector('img');
    big.src = img.currentSrc || img.src; big.alt = img.alt;
    opener = b; box.hidden = false; document.body.style.overflow = 'hidden'; close.focus();
  }));
  close.addEventListener('click', hide);
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('lb-inner')) hide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) hide(); });
})();
