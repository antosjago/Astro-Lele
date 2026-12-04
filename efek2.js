// Efek tambahan: ringan (rAF + transform/opacity saja), otomatis mati di perangkat yang minta gerak dikurangi.
(function () {
    const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const halus = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const root = document.documentElement;
    const nav = document.querySelector('nav');
    const fab = document.getElementById('fab-wa');

    // Navbar jadi pil kaca melayang + tombol WA muncul + paralaks planet
    let tunggu = false;
    function saatScroll() {
        tunggu = false;
        const y = window.scrollY;
        nav.classList.toggle('mengecil', y > 40);
        fab.classList.toggle('tampil', y > 420);
        if (!diam && y < 1200) root.style.setProperty('--sy', y);
    }
    addEventListener('scroll', () => { if (!tunggu) { tunggu = true; requestAnimationFrame(saatScroll); } }, { passive: true });
    saatScroll();

    // Hitung naik angka di ringkasan harga
    const angka = [...document.querySelectorAll('[data-ke]')];
    function hitung(el) {
        const ke = +el.dataset.ke, t0 = performance.now(), d = 1500;
        (function f(t) {
            const p = Math.min(1, (t - t0) / d);
            el.textContent = Math.round(ke * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(f);
        })(t0);
    }
    if (!diam) {
        angka.forEach(e => e.textContent = '0');
        const mulai = () => angka.forEach(hitung);
        if (document.body.classList.contains('masuk')) mulai();
        else {
            const mo = new MutationObserver(() => {
                if (document.body.classList.contains('masuk')) { mo.disconnect(); setTimeout(mulai, 500); }
            });
            mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        }
    }

    // Total harga kalkulator "pop" setiap berubah
    const total = document.getElementById('calc-total');
    if (total && !diam) {
        new MutationObserver(() => {
            total.classList.remove('pop'); void total.offsetWidth; total.classList.add('pop');
        }).observe(total, { childList: true, characterData: true, subtree: true });
    }

    if (!halus || diam) return;

    // ===== Khusus PC (mouse) =====
    // Cahaya sorot di dalam kartu mengikuti kursor
    const KARTU = '#produk-grid > div, #galeri-grid > div, #keunggulan > div > div, #kalkulator > div';
    document.addEventListener('pointermove', e => {
        const k = e.target.closest(KARTU);
        if (!k) return;
        const r = k.getBoundingClientRect();
        k.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        k.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });

    // Kartu video hero miring 3D
    document.addEventListener('pointermove', e => {
        const k = e.target.closest('.orbit-wrap > div');
        if (!k) return;
        const r = k.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        k.style.transform = `perspective(900px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) scale(1.02)`;
        k.onpointerleave = () => { k.style.transform = ''; };
    }, { passive: true });

    // Tombol "magnet"
    document.addEventListener('pointermove', e => {
        const b = e.target.closest('.hero-teks a, .hero-teks button, nav button.bg-emerald-600, .fab-wa');
        if (!b) return;
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.translate = `${dx * .18}px ${dy * .28}px`;
        b.onpointerleave = () => { b.style.translate = ''; };
    }, { passive: true });

    // Cahaya aurora mengikuti kursor (halus, 1 elemen)
    const g = document.createElement('div');
    g.className = 'kursor-cahaya';
    g.setAttribute('aria-hidden', 'true');
    document.body.appendChild(g);
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, jalan = false;
    function loop() {
        x += (tx - x) * .12; y += (ty - y) * .12;
        g.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
        if (Math.abs(tx - x) > .5 || Math.abs(ty - y) > .5) requestAnimationFrame(loop); else jalan = false;
    }
    addEventListener('pointermove', e => {
        tx = e.clientX; ty = e.clientY; g.classList.add('on');
        if (!jalan) { jalan = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => g.classList.remove('on'));
})();