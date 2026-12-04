(function () {
    const diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Intro logo -> dashboard
    const intro = document.getElementById('intro');
    let sudahMasuk = false;
    let warpSampai = 0;
    function masukDashboard() {
        if (sudahMasuk) return;
        sudahMasuk = true;
        intro.classList.add('selesai');
        if (!diam) {
            warpSampai = performance.now() + 900;
            document.body.classList.add('warp');
            setTimeout(() => document.body.classList.remove('warp'), 900);
        }
        document.body.classList.remove('intro-aktif');
        document.body.classList.add('masuk');
        setTimeout(() => intro.remove(), 900);
    }
    document.getElementById('intro-lewati').addEventListener('click', masukDashboard);
    if (diam) {
        setTimeout(masukDashboard, 400);
    } else {
        // logo dulu, lalu lele datang, mangap, dan menelan layar
        setTimeout(() => intro.classList.add('makan'), 2200);
        setTimeout(masukDashboard, 4750);
    }

    // Section muncul saat di-scroll
    if (!diam && 'IntersectionObserver' in window) {
        const pengamat = new IntersectionObserver(daftar => {
            daftar.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('tampak');
                    pengamat.unobserve(e.target);
                }
            });
        }, { rootMargin: '0px 0px -60px 0px' });
        document.querySelectorAll('#katalog, #galeri, #kalkulator, #keunggulan').forEach(el => {
            el.classList.add('reveal');
            pengamat.observe(el);
        });
    }

    // Langit berbintang + meteor (dibatasi 30 fps supaya ringan)
    const kanvas = document.getElementById('langit');
    const ctx = kanvas.getContext('2d');
    const hp = window.matchMedia('(max-width: 767px)').matches;
    let w, h, bintang = [], meteor = null, terakhir = 0;
    function ukur() {
        const lebarBaru = window.innerWidth;
        const tinggiBaru = window.innerHeight;
        // bilah alamat HP naik-turun: jangan bangun ulang bintangnya
        const bangun = lebarBaru !== w;
        w = kanvas.width = lebarBaru;
        h = kanvas.height = tinggiBaru;
        if (!bangun) return;
        const total = hp ? 70 : Math.min(180, Math.floor(w * h / 7000));
        bintang = Array.from({ length: total }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            r: Math.random() * 1.6 + .6, v: Math.random() * .5 + .08,
            f: Math.random() * Math.PI * 2,
            c: Math.random() < .15 ? '#fde68a' : Math.random() < .2 ? '#a5f3fc' : '#fff'
        }));
    }
    function gambar(t) {
        if (!diam) requestAnimationFrame(gambar);
        const warp = t < warpSampai;
        if (!warp && t - terakhir < 32) return;
        terakhir = t;
        ctx.clearRect(0, 0, w, h);
        const geser = window.scrollY;
        bintang.forEach(b => {
            if (!diam) b.y = (b.y + b.v) % h;
            const y = ((b.y - geser * b.v * .25) % h + h) % h; // parallax
            ctx.globalAlpha = .55 + .4 * Math.sin(t / 700 + b.f);
            ctx.fillStyle = b.c;
            if (warp) {
                const dx = b.x - w / 2, dy = y - h / 2;
                const p = 1 - (warpSampai - t) / 900;
                ctx.globalAlpha = 1 - p;
                ctx.strokeStyle = b.c; ctx.lineWidth = b.r;
                ctx.beginPath();
                ctx.moveTo(w / 2 + dx * (1 + p * 1.5), h / 2 + dy * (1 + p * 1.5));
                ctx.lineTo(w / 2 + dx * (1 + p * 3), h / 2 + dy * (1 + p * 3));
                ctx.stroke();
            } else {
                ctx.fillRect(b.x, y, b.r, b.r);
            }
        });
        if (diam) return;
        if (!meteor && Math.random() < .012) meteor = { x: Math.random() * w, y: Math.random() * h * .4, umur: 1 };
        if (meteor) {
            ctx.globalAlpha = Math.max(0, meteor.umur);
            ctx.strokeStyle = '#a5f3fc'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(meteor.x, meteor.y); ctx.lineTo(meteor.x - 80, meteor.y - 40); ctx.stroke();
            meteor.x += 16; meteor.y += 8; meteor.umur -= .04;
            if (meteor.umur <= 0) meteor = null;
        }
    }
    ukur();
    window.addEventListener('resize', () => { ukur(); if (diam) gambar(performance.now()); });
    requestAnimationFrame(gambar);
    document.addEventListener('visibilitychange', () => document.body.classList.toggle('jeda', document.hidden));

    // Garis progres scroll + penanda menu bawah
    const progres = document.getElementById('progres');
    const tautan = document.querySelectorAll('#dok a');
    let menunggu = false;
    function saatScroll() {
        menunggu = false;
        const maks = document.documentElement.scrollHeight - window.innerHeight;
        progres.style.transform = `scaleX(${maks > 0 ? window.scrollY / maks : 0})`;
        tautan.forEach(a => {
            const r = document.querySelector(a.hash).getBoundingClientRect();
            a.classList.toggle('aktif', r.top < window.innerHeight / 2 && r.bottom > window.innerHeight / 2);
        });
    }
    window.addEventListener('scroll', () => {
        if (!menunggu) { menunggu = true; requestAnimationFrame(saatScroll); }
    }, { passive: true });

    if (diam) return;

    // Percikan bintang saat tombol disentuh
    document.addEventListener('click', e => {
        if (!e.clientX || !e.target.closest('a, button')) return;
        for (let i = 0; i < 8; i++) {
            const p = document.createElement('i');
            p.className = 'percik';
            p.style.left = e.clientX + 'px';
            p.style.top = e.clientY + 'px';
            document.body.appendChild(p);
            const sudut = i * Math.PI / 4;
            p.animate([
                { transform: 'translate(0,0)', opacity: 1 },
                { transform: `translate(${Math.cos(sudut) * 38}px, ${Math.sin(sudut) * 38}px) scale(0)`, opacity: 0 }
            ], { duration: 550, easing: 'ease-out' }).onfinish = () => p.remove();
        }
    }, true);

    // Kartu miring 3D mengikuti mouse (PC saja)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.addEventListener('pointermove', e => {
            const k = e.target.closest('#produk-grid > div, #galeri-grid > div');
            if (!k) return;
            const r = k.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - .5;
            const y = (e.clientY - r.top) / r.height - .5;
            k.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`;
            k.onpointerleave = () => { k.style.transform = ''; };
        }, { passive: true });
    }
})();
