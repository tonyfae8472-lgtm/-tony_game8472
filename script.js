// ===== TONY_GAME8472 — interações =====
(() => {
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];

    // Ano no rodapé
    $('#year').textContent = new Date().getFullYear();

    // Navbar ao rolar
    const nav = $('#nav');
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Menu mobile
    const burger = $('#burger');
    const links = $('#navLinks');
    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        links.classList.toggle('open');
    });
    $$('a', links).forEach(a => a.addEventListener('click', () => {
        burger.classList.remove('open');
        links.classList.remove('open');
    }));

    // Link ativo conforme a seção
    const sections = $$('section[id]');
    const spy = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                $$('.nav-links a').forEach(a =>
                    a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));

    // Animação de entrada
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    $$('.reveal').forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 80}ms`;
        io.observe(el);
    });

    // Barra de XP
    setTimeout(() => { $('#xpFill').style.width = '78%'; }, 600);

    // Inventário: seleção de slot (com teclas 1-9)
    const slots = $$('.slot');
    const select = i => slots.forEach((s, j) => s.classList.toggle('active', i === j));
    slots.forEach((s, i) => s.addEventListener('click', () => select(i)));
    document.addEventListener('keydown', e => {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= slots.length && !modal.classList.contains('open')) select(n - 1);
        if (e.key === 'Escape') closeModal();
    });

    // Modal QR
    const modal = $('#qrModal');
    const qrImg = $('#qrImg');
    const qrTitle = $('#qrTitle');
    const openModal = (src, name) => {
        qrImg.src = src;
        qrImg.alt = `QR Code ${name}`;
        qrTitle.textContent = name.toUpperCase();
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    };
    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }
    $$('.btn-qr').forEach(b => b.addEventListener('click', () => openModal(b.dataset.qr, b.dataset.name)));
    $$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));

    // Partículas pixeladas (estilo XP / diamante)
    const canvas = $('#particles');
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = ['#4de8f4', '#5dd23f', '#b6ff6a', '#ffd23f', '#9d4edd'];
    let w, h, parts = [];

    const resize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        const count = Math.min(60, Math.floor((w * h) / 28000));
        parts = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            s: Math.random() < 0.8 ? 3 : 5,
            vy: 0.15 + Math.random() * 0.45,
            vx: (Math.random() - 0.5) * 0.2,
            c: colors[Math.floor(Math.random() * colors.length)],
            a: 0.2 + Math.random() * 0.5,
            t: Math.random() * Math.PI * 2
        }));
    };

    const tick = () => {
        ctx.clearRect(0, 0, w, h);
        for (const p of parts) {
            p.y -= p.vy;
            p.x += p.vx + Math.sin(p.t += 0.01) * 0.15;
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(p.t * 2));
            ctx.fillStyle = p.c;
            ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
        }
        requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduce) tick();
})();
