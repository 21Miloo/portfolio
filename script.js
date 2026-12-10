// ===== STARFIELD =====
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const STAR_COUNT = 150;
let stars = [];
let width = 0;
let height = 0;
let animationId = null;

function resizeCanvas() {
    // Scale the backing store by devicePixelRatio so stars stay sharp on retina screens
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.3,
            opacity: Math.random() * 0.8 + 0.2,
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            phase: Math.random() * Math.PI * 2
        });
    }
}

function drawStars(animate) {
    ctx.clearRect(0, 0, width, height);
    const time = Date.now() * 0.001;
    stars.forEach(star => {
        const opacity = animate
            ? star.opacity * (0.5 + 0.5 * Math.sin(time * star.twinkleSpeed * 10 + star.phase))
            : star.opacity * 0.75;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 163, 184, ${opacity})`;
        ctx.fill();
    });
}

function loop() {
    drawStars(true);
    animationId = requestAnimationFrame(loop);
}

function startStarfield() {
    cancelAnimationFrame(animationId);
    animationId = null;
    if (reducedMotion.matches) {
        drawStars(false); // static sky, no twinkling
    } else {
        loop();
    }
}

resizeCanvas();
createStars(STAR_COUNT);
startStarfield();

window.addEventListener('resize', () => {
    resizeCanvas();
    createStars(STAR_COUNT);
    if (reducedMotion.matches) drawStars(false);
});
reducedMotion.addEventListener('change', startStarfield);

// ===== MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function setMenuOpen(open) {
    navLinks.classList.toggle('active', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    const es = document.documentElement.lang === 'es';
    hamburger.setAttribute('aria-label', open ? (es ? 'Cerrar menú' : 'Close menu') : (es ? 'Abrir menú' : 'Open menu'));
}

hamburger.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('active'));
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        setMenuOpen(false);
        hamburger.focus();
    }
});

// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// ===== FADE IN =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
