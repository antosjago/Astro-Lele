// ============================================================
// PENGATURAN UTAMA (TINGGAL GANTI NAMA FILE & NOMOR WA DI SINI)
// ============================================================
const NOMOR_WA = "6285716899601"; // +62 857-1689-9601

const FILE_MEDIA = {
    // Simpan file logo lu di folder yang sama dengan nama ini (atau ganti namanya di bawah)
    logoAstroLele: "logo-astro-lele.png",

    // File aplikasi Android (.apk) dari GitHub Releases
    fileApk: "https://github.com/antosjago/Astro-Lele/releases/download/v1.0.0/app-release.apk",

    // Video & Foto Sampul Utama (Hero)
    videoUtama: "vibe-1.mp4",
    fotoSampulUtama: "suasana.jpg",

    // Foto untuk 3 Kartu Produk
    fotoLeleKonsumsi: "foto-lele-konsumsi.jpg",
    fotoBibit56: "foto-bibit-56.jpg",
    fotoBibit68: "foto-bibit-68.jpg",

    // 3 Video Vibe + Sampulnya
    videoVibe1: "vibe-1.mp4",
    sampulVibe1: "foto-vibe-1.jpg",

    videoVibe2: "vibe-2.mp4",
    sampulVibe2: "foto-vibe-2.jpg",

    videoVibe3: "vibe-3.mp4",
    sampulVibe3: "foto-vibe-3.jpg",

    // 3 Foto Galeri
    fotoGaleri1: "foto-1.jpg",
    fotoGaleri2: "fotolincah.jpg",
    fotoGaleri3: "foto-3.jpg"
};
// ============================================================

function applyLogoFallback(imgEl) {
    imgEl.onerror = function () {
        this.onerror = null;
        this.src = "data:image/svg+xml;utf8," + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="#1e1b4b" stroke="#fbbf24" stroke-width="4"/>
                <text x="50" y="57" text-anchor="middle" fill="#fbbf24" font-family="Arial,sans-serif" font-size="24" font-weight="bold">AL</text>
            </svg>
        `);
    };
    imgEl.src = FILE_MEDIA.logoAstroLele;
}

applyLogoFallback(document.getElementById('nav-logo'));
applyLogoFallback(document.getElementById('footer-logo'));
applyLogoFallback(document.getElementById('intro-logo'));
document.getElementById('hero-thumb-img').src = FILE_MEDIA.fotoSampulUtama;

const linkApk = document.getElementById('link-download-apk');
if (linkApk) linkApk.href = FILE_MEDIA.fileApk;

function openHeroVideo() {
    openLightbox('video', FILE_MEDIA.videoUtama, 'Vibe Kolam Astro Lele');
}

const produkData = [
    {
        id: 1,
        kategori: "konsumsi",
        nama: "Lele Konsumsi Segar",
        ukuran: "Isi 7 - 9 ekor / kg",
        harga: "Rp 25.000",
        satuan: "/ kg",
        stok: "Ready Stok",
        foto: FILE_MEDIA.fotoLeleKonsumsi,
        deskripsi: "Lele segar langsung dari kolam untuk warung pecel lele, penyetan, maupun konsumsi harian. Daging kesat dan bersih."
    },
    {
        id: 2,
        kategori: "bibit",
        nama: "Bibit Lele Ukuran 5 - 6 cm",
        ukuran: "Ukuran 5 - 6 cm (Isi 100 ekor)",
        harga: "Rp 30.000",
        satuan: "/ 100 ekor",
        stok: "Ready Stok",
        foto: FILE_MEDIA.fotoBibit56,
        deskripsi: "Bibit lele lincah dan sehat ukuran 5-6 cm, aktif makan pelet, dan siap tebar ke kolam pembesaran."
    },
    {
        id: 3,
        kategori: "bibit",
        nama: "Bibit Lele Ukuran 6 - 8 cm",
        ukuran: "Ukuran 6 - 8 cm (Isi 100 ekor)",
        harga: "Rp 35.000",
        satuan: "/ 100 ekor",
        stok: "Ready Stok",
        foto: FILE_MEDIA.fotoBibit68,
        deskripsi: "Bibit ukuran besar 6-8 cm, daya tahan tubuh lebih kuat, pertumbuhan lebih cepat, dan tingkat kematian rendah."
    }
];

const galeriData = [
    { tipe: "video", judul: "Video Vibe Kolam #1", thumbnail: FILE_MEDIA.sampulVibe1, src: FILE_MEDIA.videoVibe1 },
    { tipe: "video", judul: "Video Vibe Kolam #2", thumbnail: FILE_MEDIA.sampulVibe2, src: FILE_MEDIA.videoVibe2 },
    { tipe: "video", judul: "Video Vibe Kolam #3", thumbnail: FILE_MEDIA.sampulVibe3, src: FILE_MEDIA.videoVibe3 },
    { tipe: "foto", judul: "Foto Kolam & Air Terjaga", thumbnail: FILE_MEDIA.fotoGaleri1, src: FILE_MEDIA.fotoGaleri1 },
    { tipe: "foto", judul: "Foto Bibit Lele Sehat & Lincah", thumbnail: FILE_MEDIA.fotoGaleri2, src: FILE_MEDIA.fotoGaleri2 },
    { tipe: "foto", judul: "Foto Siap Kirim Orderan", thumbnail: FILE_MEDIA.fotoGaleri3, src: FILE_MEDIA.fotoGaleri3 }
];

function renderProduk(filter = 'semua') {
    const grid = document.getElementById('produk-grid');
    const filtered = filter === 'semua' ? produkData : produkData.filter(p => p.kategori === filter);

    grid.innerHTML = filtered.map(item => `
        <div class="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
            <div class="relative aspect-[4/3] bg-slate-950 overflow-hidden group">
                <img src="${item.foto}" loading="lazy" decoding="async" 
                     onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1516684669134-de6f7c473a2a?auto=format&fit=crop&w=800&q=80'"
                     alt="${item.nama}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-80">
                <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase ${item.kategori === 'bibit' ? 'bg-amber-400 text-slate-950' : 'bg-emerald-600 text-white'}">
                    ${item.kategori === 'bibit' ? 'Bibit Unggul' : 'Konsumsi'}
                </span>
                <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-white text-xs font-semibold">
                    ${item.stok}
                </span>
            </div>
            <div class="p-5 flex-1 flex flex-col">
                <p class="text-xs font-bold text-amber-400 mb-1">${item.ukuran}</p>
                <h3 class="font-extrabold text-lg text-white mb-2">${item.nama}</h3>
                <p class="text-sm text-slate-400 mb-5 flex-1">${item.deskripsi}</p>
                <div class="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                    <div>
                        <span class="text-xl font-extrabold text-white">${item.harga}</span>
                        <span class="text-xs text-slate-400 font-semibold">${item.satuan}</span>
                    </div>
                    <button onclick="orderDirectWA('Halo Astro Lele, saya mau pesan *${item.nama}* (${item.ukuran}) harga ${item.harga}${item.satuan}. Apakah stok tersedia?')" 
                        class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 border border-emerald-500/20">
                        <i class="fa-brands fa-whatsapp text-sm text-white"></i>
                        Order
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterProduk(kategori) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('bg-slate-800', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-400');
    });
    const activeBtn = document.getElementById(`btn-${kategori}`);
    activeBtn.classList.add('bg-slate-800', 'text-white', 'shadow-sm');
    activeBtn.classList.remove('text-slate-400');
    renderProduk(kategori);
}

function renderGaleri(filter = 'semua') {
    const grid = document.getElementById('galeri-grid');
    const filtered = filter === 'semua' ? galeriData : galeriData.filter(g => g.tipe === filter);

    grid.innerHTML = filtered.map(item => `
        <div onclick="openLightbox('${item.tipe}', '${item.src}', '${item.judul}')" 
             class="group relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-video cursor-pointer">
            <img src="${item.thumbnail}" loading="lazy" decoding="async" 
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'"
                 alt="${item.judul}" class="w-full h-full object-cover opacity-50 group-hover:scale-105 transition duration-500">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent p-4 flex flex-col justify-between">
                <div class="self-end">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${item.tipe === 'video' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-200'}">
                        <i class="fa-solid ${item.tipe === 'video' ? 'fa-video' : 'fa-camera'}"></i>
                        ${item.tipe === 'video' ? 'VIDEO VIBE' : 'FOTO'}
                    </span>
                </div>
                <div class="flex items-center justify-between gap-3">
                    <p class="font-bold text-sm text-white line-clamp-2">${item.judul}</p>
                    <div class="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white flex items-center justify-center shrink-0 group-hover:bg-amber-400 group-hover:text-slate-950 transition">
                        <i class="fa-solid ${item.tipe === 'video' ? 'fa-play ml-0.5' : 'fa-expand'}"></i>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function filterGaleri(tipe) {
    document.querySelectorAll('.gal-btn').forEach(btn => {
        btn.classList.remove('bg-amber-500', 'text-slate-950');
        btn.classList.add('text-slate-300');
    });
    const activeBtn = document.getElementById(`gal-${tipe}`);
    activeBtn.classList.add('bg-amber-500', 'text-slate-950');
    activeBtn.classList.remove('text-slate-300');
    renderGaleri(tipe);
}

function openLightbox(tipe, src, judul) {
    const modal = document.getElementById('lightbox-modal');
    const titleEl = document.getElementById('lightbox-title');
    const contentEl = document.getElementById('lightbox-content');

    titleEl.textContent = judul;

    if (tipe === 'video') {
        contentEl.innerHTML = `
            <video controls autoplay playsinline class="w-full max-h-[75vh] outline-none">
                <source src="${src}" type="video/mp4">
                Browser Anda tidak mendukung pemutar video HTML5. Pastikan file <b>${src}</b> berada di folder yang sama.
            </video>
        `;
    } else {
        contentEl.innerHTML = `
            <img src="${src}" alt="${judul}" class="max-h-[75vh] w-auto object-contain">
        `;
    }

    modal.classList.remove('hidden');
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const contentEl = document.getElementById('lightbox-content');
    contentEl.innerHTML = '';
    modal.classList.add('hidden');
}

function hitungEstimasi() {
    const select = document.getElementById('calc-produk').value.split('|');
    const harga = parseInt(select[0]);
    const satuan = select[1];
    const kelipatanEkor = parseInt(select[2]);
    const jumlah = parseInt(document.getElementById('calc-jumlah').value) || 0;
    const total = harga * jumlah;

    document.getElementById('calc-satuan-label').textContent = satuan;
    document.getElementById('calc-total').textContent = "Rp " + total.toLocaleString('id-ID');

    const infoBox = document.getElementById('calc-info-kolam');
    if (kelipatanEkor > 1) {
        const totalEkor = jumlah * kelipatanEkor;
        const luasSaran = Math.max(1, Math.ceil(totalEkor / 150));
        infoBox.innerHTML = `
            <p><i class="fa-solid fa-fish text-amber-400 mr-1.5"></i>Total jumlah bibit: <b>${totalEkor.toLocaleString('id-ID')} ekor</b> (${jumlah} paket × 100 ekor).</p>
            <p><i class="fa-solid fa-water text-amber-400 mr-1.5"></i>Rekomendasi luas kolam: minimal <b>${luasSaran} m²</b> (padat tebar ideal 100-150 ekor/m²).</p>
            <p><i class="fa-solid fa-shield-heart text-amber-400 mr-1.5"></i>Sudah termasuk packing plastik + oksigen murni.</p>
        `;
    } else {
        infoBox.innerHTML = `
            <p><i class="fa-solid fa-utensils text-amber-400 mr-1.5"></i>Total berat: <b>${jumlah} kg</b> (estimasi sekitar ${jumlah * 8} ekor ukuran standar).</p>
            <p><i class="fa-solid fa-truck text-amber-400 mr-1.5"></i>Dikirim dalam kondisi hidup segar langsung dari kolam.</p>
        `;
    }
}

function kirimOrderKalkulator() {
    const select = document.getElementById('calc-produk').value.split('|');
    const satuan = select[1];
    const kelipatanEkor = parseInt(select[2]);
    const namaProduk = select[3];
    const jumlah = parseInt(document.getElementById('calc-jumlah').value) || 0;
    const totalText = document.getElementById('calc-total').textContent;

    let detailJumlah = `${jumlah} ${satuan}`;
    if (kelipatanEkor > 1) {
        detailJumlah = `${jumlah} paket (${(jumlah * kelipatanEkor).toLocaleString('id-ID')} ekor)`;
    }

    const pesan = `Halo Astro Lele, saya mau order:\n• Produk: *${namaProduk}*\n• Jumlah: *${detailJumlah}*\n• Estimasi Total: *${totalText}*\n\nMohon info ketersediaan & pengirimannya ya.`;
    orderDirectWA(pesan);
}

function orderDirectWA(pesan) {
    const url = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, '_blank');
}

const menuBtn = document.getElementById('mobile-menu-btn');
const menuBox = document.getElementById('mobile-menu');
function setMenu(buka) {
    menuBox.classList.toggle('hidden', !buka);
    menuBtn.classList.toggle('buka', buka);
    menuBtn.setAttribute('aria-expanded', buka);
}
menuBtn.addEventListener('click', e => { e.stopPropagation(); setMenu(menuBox.classList.contains('hidden')); });
menuBox.addEventListener('click', e => { if (e.target.closest('a, button')) setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('nav')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeLightbox(); } });

renderProduk();
renderGaleri();
hitungEstimasi();
