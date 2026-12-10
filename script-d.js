// ===== MENU =====
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

function setMenuOpen(open) {
    siteNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
    setMenuOpen(!siteNav.classList.contains('open'));
});

siteNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav.classList.contains('open')) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

// ===== AUTOPLAY ONLY WHEN MOTION IS WELCOME =====
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (reducedMotion.matches) {
    document.querySelectorAll('video[autoplay]').forEach(v => {
        v.removeAttribute('autoplay');
        v.pause();
        v.controls = true;
    });
}
