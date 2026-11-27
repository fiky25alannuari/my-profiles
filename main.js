// Theme Management
(function initTheme() {
  const saved = localStorage.getItem('fa-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle button
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    const updateIcon = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      themeBtn.textContent = isDark ? '☀️' : '🌙';
      themeBtn.title = isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap';
    };
    updateIcon();
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('fa-theme', next);
      updateIcon();
    });
  }

  // Mobile nav toggle
  const mobileBtn = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Profile photo fallback & local photo preview helper (zero inline JS)
  const photoInput = document.getElementById('localPhotoInput');
  const profileImg = document.getElementById('profilePhotoImg');
  const photoFallback = document.getElementById('photoFallback');
  if (profileImg) {
    const showFallback = () => {
      profileImg.classList.add('is-hidden');
      if (photoFallback) photoFallback.classList.remove('is-hidden');
    };
    profileImg.addEventListener('error', showFallback);
    if (profileImg.complete && profileImg.naturalWidth === 0) {
      showFallback();
    }
  }
  if (photoInput && profileImg) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        profileImg.src = ev.target.result;
        profileImg.classList.remove('is-hidden');
        if (photoFallback) photoFallback.classList.add('is-hidden');
      };
      reader.readAsDataURL(file);
    });
  }

  // Experience page category filter
  const expFilters = document.querySelectorAll('[data-exp-filter]');
  const expItems = document.querySelectorAll('[data-exp-cat]');
  if (expFilters.length && expItems.length) {
    expFilters.forEach(btn => {
      btn.addEventListener('click', () => {
        expFilters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-exp-filter');
        expItems.forEach(item => {
          const cats = item.getAttribute('data-exp-cat') || '';
          item.style.display = (cat === 'all' || cats.includes(cat)) ? 'block' : 'none';
        });
      });
    });
  }

  // Blog loader (reads data/posts.json with built-in fallback)
  const blogGrid = document.getElementById('blogGrid');
  const homeBlogGrid = document.getElementById('homeBlogGrid');
  if (blogGrid || homeBlogGrid) {
    const fallbackPosts = [
      {
        id: "menurunkan-klaim-logistik-20-persen",
        title: "Menurunkan Tingkat Klaim Logistik Hingga 20% Melalui Analisis Pola Perputaran Paket",
        date: "15 November 2026",
        category: "Data Analytics & Logistics",
        readTime: "4 menit baca",
        excerpt: "Bagaimana pendekatan berbasis data menggunakan Excel & Spreadsheet membantu mendeteksi bottleneck operasional saat Peak Season dan menekan klaim kerusakan barang secara signifikan.",
        content: [
          "Periode puncak pengiriman (Peak Season) di industri logistik sering kali diikuti oleh lonjakan risiko keterlambatan, kerusakan, maupun kehilangan paket.",
          "Selama bertugas sebagai Service Quality Specialist / Data Analyst di J&T Express Tangerang, saya menarik data mentah perputaran paket harian, melakukan pembersihan data, dan memetakannya berdasarkan titik transit serta kecepatan armada.",
          "Hasilnya, tingkat klaim kerusakan dan kehilangan barang berhasil turun sebesar 15% hingga 20% selama Peak Season."
        ]
      },
      {
        id: "sistem-pelaporan-operasional-zero-error",
        title: "Membangun Sistem Pelaporan Operasional Zero-Error dengan Advanced Excel & Spreadsheet",
        date: "28 Oktober 2026",
        category: "Excel & Spreadsheet",
        readTime: "5 menit baca",
        excerpt: "Praktik terbaik menyusun struktur database operasional, validasi otomatis, dan rekonsiliasi stok agar laporan harian bebas dari human error.",
        content: [
          "Akurasi data adalah fondasi utama dalam pengambilan keputusan manajerial.",
          "Saya menerapkan tiga lapisan kontrol pada template spreadsheet: Data Validation, formula rekonsiliasi otomatis (SUMIFS, INDEX-MATCH/XLOOKUP), serta pemisahan raw data dan dashboard ringkasan.",
          "Pendekatan ini menjaga error rate tetap mendekati 0%."
        ]
      },
      {
        id: "menyelaraskan-sop-dan-service-quality",
        title: "Menyelaraskan SOP Lapangan dan Service Quality untuk Menjaga Retensi Mitra & Pelanggan",
        date: "10 Oktober 2026",
        category: "Operations & Leadership",
        readTime: "4 menit baca",
        excerpt: "Pelajaran dari memimpin tim customer service hingga mengelola operasional lapangan: mengapa komunikasi empatik dan SOP yang jelas harus berjalan beriringan.",
        content: [
          "Banyak organisasi memiliki dokumen SOP yang lengkap, namun tetap menghadapi friksi di lapangan.",
          "Dengan membangun jalur eskalasi yang jelas, evaluasi berkala berbasis metrik SLA, serta pendampingan langsung kepada staf, tim mampu menyelesaikan masalah di lapangan lebih cepat."
        ]
      }
    ];

    const renderPosts = (posts) => {
      if (homeBlogGrid) {
        homeBlogGrid.innerHTML = posts.slice(0, 2).map(p => `
          <article class="card">
            <span class="tag tag-primary">${p.category}</span>
            <h3 style="margin-top:12px;">${p.title}</h3>
            <p style="font-size:0.82rem; margin-bottom:8px;">${p.date} • ${p.readTime}</p>
            <p>${p.excerpt}</p>
            <div style="margin-top:16px;">
              <a href="blog.html#${p.id}" class="btn btn-outline btn-sm">Baca Selengkapnya →</a>
            </div>
          </article>
        `).join('');
      }
      if (blogGrid) {
        const searchInput = document.getElementById('blogSearch');
        const catBtns = document.querySelectorAll('[data-blog-cat]');
        let currentCat = 'all';

        const draw = () => {
          const q = (searchInput ? searchInput.value : '').toLowerCase();
          const filtered = posts.filter(p => {
            const matchCat = currentCat === 'all' || p.category === currentCat;
            const matchQ = p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
            return matchCat && matchQ;
          });
          if (!filtered.length) {
            blogGrid.innerHTML = '<div class="card"><p>Belum ada artikel yang cocok dengan pencarian Anda.</p></div>';
            return;
          }
          blogGrid.innerHTML = filtered.map(p => `
            <article class="card" id="${p.id}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="tag tag-primary">${p.category}</span>
                <span style="font-size:0.8rem; color:var(--text-muted);">${p.date} • ${p.readTime}</span>
              </div>
              <h3 style="margin-top:12px;">${p.title}</h3>
              <p>${p.excerpt}</p>
              <div style="margin-top:16px;">
                <button class="btn btn-primary btn-sm" onclick="openPostModal('${p.id}')">Baca Artikel Lengkap</button>
              </div>
            </article>
          `).join('');
        };

        window.__allPosts = posts;
        draw();

        if (searchInput) searchInput.addEventListener('input', draw);
        catBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            catBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCat = btn.getAttribute('data-blog-cat');
            draw();
          });
        });

        if (window.location.hash) {
          const targetId = window.location.hash.replace('#', '');
          setTimeout(() => openPostModal(targetId), 200);
        }
      }
    };

    fetch('data/posts.json')
      .then(r => r.ok ? r.json() : fallbackPosts)
      .then(data => renderPosts(data))
      .catch(() => renderPosts(fallbackPosts));
  }
});

function openPostModal(postId) {
  const posts = window.__allPosts || [];
  const post = posts.find(p => p.id === postId);
  const modal = document.getElementById('postModal');
  if (!post || !modal) return;
  document.getElementById('modalCategory').textContent = post.category;
  document.getElementById('modalTitle').textContent = post.title;
  document.getElementById('modalMeta').textContent = `${post.date} • ${post.readTime}`;
  document.getElementById('modalBody').innerHTML = post.content.map(par => `<p style="margin-bottom:14px;">${par}</p>`).join('');
  modal.classList.add('open');
}

function closeModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.remove('open');
}

function sendContactMessage(channel) {
  const name = (document.getElementById('senderName')?.value || '').trim();
  const topic = (document.getElementById('senderTopic')?.value || 'Kolaborasi / Peluang Karier').trim();
  const message = (document.getElementById('senderMessage')?.value || '').trim();
  if (!name || !message) {
    alert('Mohon isi nama dan pesan Anda terlebih dahulu.');
    return;
  }
  const fullText = `Halo Fiky Alannuari,\n\nNama: ${name}\nTopik: ${topic}\n\nPesan:\n${message}`;
  if (channel === 'whatsapp') {
    window.open(`https://wa.me/6281387926814?text=${encodeURIComponent(fullText)}`, '_blank');
  } else {
    window.location.href = `mailto:fiky25alannuari@gmail.com?subject=${encodeURIComponent('[Website Portfolio] ' + topic + ' - ' + name)}&body=${encodeURIComponent(fullText)}`;
  }
}
