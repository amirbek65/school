/* =============================================
   ШКОЛА №88 — ТАШКЕНТ — SCRIPT.JS
   ============================================= */

/* ---- PRELOADER ---- */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        triggerReveal();
    }, 1800);
});

/* ---- CURSOR ---- */
(function() {
    const cursor = document.getElementById('cursor');
    const dot = document.getElementById('cursorDot');
    if (!cursor) return;
    let mx = 0,
        my = 0,
        cx = 0,
        cy = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
    });

    function animateCursor() {
        cx += (mx - cx) * 0.12;
        cy += (my - cy) * 0.12;
        cursor.style.left = cx + 'px';
        cursor.style.top = cy + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .val-card, .tc, .sc, .lc, .ach-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
})();

/* ---- SCROLL PROGRESS ---- */
window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / docH) * 100;
    document.getElementById('scrollBar').style.width = progress + '%';
}, { passive: true });

/* ---- NAV SCROLL ---- */
(function() {
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // Burger
    const burger = document.getElementById('navBurger');
    const links = document.getElementById('navLinks');
    if (burger && links) {
        burger.addEventListener('click', () => links.classList.toggle('open'));
        links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const t = document.querySelector(a.getAttribute('href'));
            if (t) { e.preventDefault();
                t.scrollIntoView({ behavior: 'smooth' }); }
        });
    });
})();

/* ---- REVEAL ON SCROLL ---- */
function triggerReveal() {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    els.forEach(el => obs.observe(el));
}
document.addEventListener('DOMContentLoaded', triggerReveal);

/* ---- COUNTERS ---- */
(function() {
    const counters = document.querySelectorAll('[data-target]');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target;
            const target = +el.dataset.target;
            const start = performance.now();
            const dur = 2200;

            function tick(now) {
                const t = Math.min((now - start) / dur, 1);
                const eased = 1 - Math.pow(1 - t, 4);
                el.textContent = Math.round(eased * target).toLocaleString('ru');
                if (t < 1) requestAnimationFrame(tick);
                else el.textContent = target.toLocaleString('ru');
            }
            requestAnimationFrame(tick);
            obs.unobserve(el);
        });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
})();

/* ---- DRAG SCROLL (SCHOOL LIFE) ---- */
(function() {
    const slider = document.querySelector('.life-scroll');
    if (!slider) return;
    let isDown = false,
        startX, scrollLeft;

    slider.addEventListener('mousedown', e => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => isDown = false);
    slider.addEventListener('mouseup', () => isDown = false);
    slider.addEventListener('mousemove', e => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        slider.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
})();

/* ---- PARALLAX HERO SHAPES ---- */
(function() {
    const shapes = document.querySelectorAll('.hb-shape');
    window.addEventListener('mousemove', e => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;
        shapes.forEach((s, i) => {
            const factor = (i + 1) * 15;
            s.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
        });
    });
})();

/* ---- CONTACT FORM ---- */
(function() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('button[type=submit]');
        const spans = btn.querySelectorAll('span');
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        spans[0].textContent = 'Сообщение отправлено!';
        spans[1].textContent = '✓';
        setTimeout(() => {
            btn.style.background = '';
            spans[0].textContent = 'Отправить сообщение';
            spans[1].textContent = '→';
            form.reset();
        }, 3500);
    });
})();

/* ---- CARD TILT EFFECT ---- */
(function() {
    document.querySelectorAll('.val-card, .tc, .ach-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `translateY(-8px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();

/* ---- ACTIVE NAV HIGHLIGHT ---- */
(function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(a => {
                    a.style.color = '';
                    a.style.background = '';
                    if (a.getAttribute('href') === '#' + entry.target.id) {
                        a.style.color = 'var(--primary)';
                        a.style.background = 'rgba(30,64,175,0.08)';
                    }
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => obs.observe(s));
})();

/* ---- FLOATING PARTICLES HERO ---- */
(function() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const symbols = ['📚', '🎓', '✏️', '📐', '🔬', '🌟', '🇺🇿', '🏆'];
    for (let i = 0; i < 12; i++) {
        const p = document.createElement('div');
        const sym = symbols[Math.floor(Math.random() * symbols.length)];
        const x = Math.random() * 100;
        const delay = Math.random() * 10;
        const dur = Math.random() * 12 + 10;
        const size = Math.random() * 14 + 12;
        p.textContent = sym;
        p.style.cssText = `
      position: absolute;
      left: ${x}%;
      bottom: -40px;
      font-size: ${size}px;
      opacity: 0.12;
      pointer-events: none;
      animation: floatUp ${dur}s ${delay}s linear infinite;
      z-index: 1;
    `;
        hero.appendChild(p);
    }
    const style = document.createElement('style');
    style.textContent = `
    @keyframes floatUp {
      0% { transform: translateY(0) rotate(0deg); opacity: 0; }
      10% { opacity: 0.12; }
      90% { opacity: 0.06; }
      100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
    }
  `;
    document.head.appendChild(style);
})();

/* ---- NUMBER GLOW ON HERO STATS ---- */
(function() {
    document.querySelectorAll('.hstat').forEach(stat => {
        stat.addEventListener('mouseenter', () => {
            stat.querySelector('.hnum').style.textShadow = '0 0 30px rgba(251,191,36,0.8)';
        });
        stat.addEventListener('mouseleave', () => {
            stat.querySelector('.hnum').style.textShadow = '';
        });
    });
})();