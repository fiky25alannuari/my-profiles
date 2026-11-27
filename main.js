// =========================================================================
        // 1. THEME MANAGEMENT (LIGHT / DARK MODE)
        // =========================================================================
        const htmlEl = document.documentElement;
        const themeToggleBtn = document.getElementById('theme-toggle');
        const themeIcon = document.getElementById('theme-icon');

        function applyTheme(theme) {
            if (theme === 'dark') {
                htmlEl.classList.add('dark');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                htmlEl.classList.remove('dark');
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }

        // Initialize theme from localStorage or system preference
        const savedTheme = localStorage.getItem('fiky_portfolio_theme');
        if (savedTheme) {
            applyTheme(savedTheme);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            applyTheme('dark');
        }

        themeToggleBtn.addEventListener('click', () => {
            const isDark = htmlEl.classList.contains('dark');
            const nextTheme = isDark ? 'light' : 'dark';
            applyTheme(nextTheme);
            localStorage.setItem('fiky_portfolio_theme', nextTheme);
        });

        // =========================================================================
        // 2. SPA NAVIGATION (SMOOTH MULTI-PAGE TABS)
        // =========================================================================
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileMenuIcon = document.getElementById('mobile-menu-icon');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const isOpen = !mobileMenu.classList.contains('hidden');
            mobileMenuIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });

        function switchTab(tabId) {
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(sec => {
                sec.classList.remove('active');
            });

            // Show target tab
            const target = document.getElementById('tab-' + tabId);
            if (target) {
                target.classList.add('active');
            }

            // Update active state on navigation buttons
            document.querySelectorAll('.nav-btn').forEach(btn => {
                if (btn.dataset.nav === tabId) {
                    btn.classList.add('bg-white', 'dark:bg-slate-900', 'text-brand-600', 'dark:text-brand-400', 'shadow-sm', 'font-semibold');
                    btn.classList.remove('text-slate-600', 'dark:text-slate-300');
                } else {
                    btn.classList.remove('bg-white', 'dark:bg-slate-900', 'text-brand-600', 'dark:text-brand-400', 'shadow-sm', 'font-semibold');
                    btn.classList.add('text-slate-600', 'dark:text-slate-300');
                }
            });

            // Close mobile menu if open
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                mobileMenuIcon.className = 'fa-solid fa-bars';
            }

            // Scroll smoothly to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Trigger CV Tab + Browser Print
        function triggerPrintCV() {
            switchTab('cv');
            setTimeout(() => {
                window.print();
            }, 350);
        }

        // =========================================================================
        // 4. EXPERIENCE CATEGORY FILTER
        // =========================================================================
        function filterExperience(category) {
            // Update filter button UI
            document.querySelectorAll('.exp-filter-btn').forEach(btn => {
                if (btn.dataset.expFilter === category) {
                    btn.className = 'exp-filter-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-brand-600 text-white shadow-sm';
                } else {
                    btn.className = 'exp-filter-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-400';
                }
            });

            // Show/hide cards
            document.querySelectorAll('.exp-card').forEach(card => {
                const cardCats = card.dataset.category || '';
                if (category === 'all' || cardCats.includes(category)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        // =========================================================================
        // 5. BLOG & INSIGHTS (DATA, FILTER, ADD ARTICLE, MODAL)
        // =========================================================================
        let activeBlogCategory = 'Semua';

        const initialArticles = [
            {
                id: 1,
                title: 'Strategi Analisis Data Logistik untuk Menekan Klaim Kerusakan hingga 20% saat Peak Season',
                category: 'Operasional & Logistik',
                date: '14 November 2026',
                readTime: '4 Menit Baca',
                excerpt: 'Bagaimana pembersihan data perputaran paket dan pemetaan bottleneck armada mampu menekan biaya klaim secara signifikan.',
                content: `Periode puncak (Peak Season) dalam industri logistik selalu membawa tantangan ganda: lonjakan volume paket hingga berkali-kali lipat dan tekanan menjaga SLA pengiriman tetap tepat waktu.\n\nBerdasarkan pengalaman mengelola data operasional di lapangan, kunci utama menekan angka klaim kerusakan dan kehilangan bukan hanya menambah tenaga kerja, melainkan membaca pola perputaran data secara presisi:\n\n1. Pembersihan & Segmentasi Data Harian: Tarik log pergerakan paket dari titik sortir hingga kurir pengantar, lalu kelompokkan berdasarkan rute dengan rasio keterlambatan tertinggi.\n2. Deteksi Dini Titik Bottleneck: Dengan tabel pivot dan indikator peringatan dini di Excel/Spreadsheet, tim operasional dapat segera mengalihkan beban sortir sebelum terjadi penumpukan fisik di gudang.\n3. Audit Kepatuhan SOP QC: Pastikan setiap paket berisiko tinggi (fragile/bernilai tinggi) melewati verifikasi pemindaian ganda.\n\nHasilnya, efisiensi alur penanganan di gudang meningkat dan rasio klaim kerusakan maupun kehilangan berhasil ditekan sebesar 15% hingga 20%.`
            },
            {
                id: 2,
                title: 'Membangun Sistem Pelaporan & Rekonsiliasi Stok Zero-Error di Spreadsheet',
                category: 'Data & Spreadsheet',
                date: '28 Oktober 2026',
                readTime: '5 Menit Baca',
                excerpt: 'Penerapan validasi silang otomatis, Data Validation, dan struktur audit untuk menjaga error rate mendekati 0%.',
                content: `Kesalahan input data sekecil apa pun dalam manajemen stok retail maupun laporan operasional dapat berdampak berantai pada keputusan bisnis. Untuk mencapai standar akurasi dengan error rate mendekati 0%, struktur spreadsheet harus dirancang sebagai sistem kontrol, bukan sekadar tabel pencatatan biasa.\n\nBeberapa prinsip utama yang selalu saya terapkan:\n\n1. Pemisahan Sheet Input, Master Data, dan Laporan: Jangan pernah mencampur data mentah transaksi dengan tabel rekapitulasi akhir.\n2. Penerapan Data Validation Ketat: Batasi input kode barang, kategori, dan status menggunakan dropdown dinamis untuk menghilangkan kesalahan ketik (typo).\n3. Formula Rekonsiliasi Silang (Cross-Check): Gunakan kombinasi INDEX-MATCH / XLOOKUP serta pengecekan selisih otomatis (Stok Awal + Masuk - Keluar = Stok Akhir) yang langsung memberi warna peringatan merah jika terdapat selisih 1 unit sekalipun.\n\nDengan disiplin alur kerja ini, proses audit harian menjadi jauh lebih cepat, transparan, dan dapat dipertanggungjawabkan.`
            },
            {
                id: 3,
                title: 'Menjembatani Service Quality Lapangan dengan Kepuasan Mitra & Pelanggan',
                category: 'Service Quality',
                date: '05 Oktober 2026',
                readTime: '3 Menit Baca',
                excerpt: 'Mengubah data keluhan pelanggan menjadi perbaikan SOP preventif yang meningkatkan retensi mitra.',
                content: `Banyak organisasi memandang divisi Customer Service dan penanganan keluhan hanya sebagai unit reaktif di hilir. Padahal, setiap keluhan yang masuk adalah data diagnostik paling jujur mengenai celah operasional di hulu.\n\nDalam memimpin tim Customer Service maupun mengawasi aktivasi kampanye mitra di lapangan, pendekatan Service Quality yang efektif meliputi:\n\n• Kategorisasi Akar Masalah (Root Cause): Kelompokkan setiap tiket keluhan berdasarkan penyebab teknis, miskomunikasi jadwal, atau ketidaksesuaian SOP.\n• Umpan Balik Cepat ke Tim Lapangan: Sampaikan temuan tren keluhan mingguan kepada koordinator lapangan agar perbaikan dilakukan sebelum masalah meluas.\n• Coaching Berbasis Empati & Solusi: Latih staf garis depan untuk tidak sekadar menjawab sesuai skrip, tetapi memahami urgensi mitra dan mengawal penyelesaian hingga tuntas (end-to-end resolution).`
            }
        ];

        // Load saved custom articles from localStorage if available
        let blogArticles = [...initialArticles];
        try {
            const savedCustom = JSON.parse(localStorage.getItem('fiky_custom_articles') || '[]');
            if (Array.isArray(savedCustom) && savedCustom.length > 0) {
                blogArticles = [...savedCustom, ...initialArticles];
            }
        } catch (e) {
            console.warn('Gagal memuat artikel tersimpan:', e);
        }

        function setBlogCategory(cat) {
            activeBlogCategory = cat;
            document.querySelectorAll('.blog-cat-btn').forEach(btn => {
                if (btn.dataset.blogCat === cat) {
                    btn.className = 'blog-cat-btn px-3 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white';
                } else {
                    btn.className = 'blog-cat-btn px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
                }
            });
            renderBlogPosts();
        }

        function renderBlogPosts() {
            const grid = document.getElementById('blog-grid');
            const query = (document.getElementById('blog-search-input').value || '').toLowerCase().trim();

            const filtered = blogArticles.filter(art => {
                const matchCat = activeBlogCategory === 'Semua' || art.category === activeBlogCategory;
                const matchQuery = !query || 
                    art.title.toLowerCase().includes(query) || 
                    art.excerpt.toLowerCase().includes(query) ||
                    art.category.toLowerCase().includes(query);
                return matchCat && matchQuery;
            });

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="md:col-span-3 text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                        <i class="fa-regular fa-folder-open text-3xl text-slate-400 mb-3"></i>
                        <p class="font-semibold text-slate-700 dark:text-slate-300">Tidak ada artikel yang cocok dengan pencarian Anda.</p>
                    </div>
                `;
                return;
            }

            grid.innerHTML = filtered.map(art => `
                <article class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-brand-50 dark:bg-brand-950/70 text-brand-600 dark:text-brand-400">
                                ${escapeHTML(art.category)}
                            </span>
                            <span class="text-[11px] text-slate-400">${escapeHTML(art.readTime)}</span>
                        </div>
                        <h3 class="font-heading text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2.5">
                            ${escapeHTML(art.title)}
                        </h3>
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            ${escapeHTML(art.excerpt)}
                        </p>
                    </div>
                    <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <span class="text-[11px] text-slate-400"><i class="fa-regular fa-calendar mr-1"></i> ${escapeHTML(art.date)}</span>
                        <button onclick="openArticleModal(${art.id})" class="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center gap-1">
                            Baca Selengkapnya <i class="fa-solid fa-arrow-right text-[10px]"></i>
                        </button>
                    </div>
                </article>
            `).join('');
        }

        // Client-side author gate: a deterrent only, not server-side authentication.
        let articleEditorAuthorized = false;
        const articlePasswordHash = 'a6240c645b3657739133e831dbeeeb0c75858a5064771c0677752185ea2411dc';

        function openArticleAccessModal() {
            const modal = document.getElementById('article-access-modal');
            document.getElementById('article-access-error').classList.add('hidden');
            document.getElementById('article-access-password').value = '';
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            setTimeout(() => document.getElementById('article-access-password').focus(), 50);
        }

        function closeArticleAccessModal() {
            const modal = document.getElementById('article-access-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        async function verifyArticleAccess(password) {
            if (!window.crypto || !window.crypto.subtle) return false;
            const bytes = new TextEncoder().encode(password);
            const digest = await window.crypto.subtle.digest('SHA-256', bytes);
            const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
            return hash === articlePasswordHash;
        }

        function toggleNewArticleForm() {
            if (!articleEditorAuthorized) {
                openArticleAccessModal();
                return;
            }
            document.getElementById('new-article-panel').classList.toggle('hidden');
        }

        document.getElementById('article-access-form').addEventListener('submit', async function(e) {
            e.preventDefault();
            const password = document.getElementById('article-access-password').value;
            const submitButton = this.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            try {
                if (await verifyArticleAccess(password)) {
                    articleEditorAuthorized = true;
                    closeArticleAccessModal();
                    document.getElementById('new-article-panel').classList.remove('hidden');
                    showToast('Akses Diberikan', 'Formulir artikel berhasil dibuka.');
                } else {
                    document.getElementById('article-access-error').classList.remove('hidden');
                }
            } catch (error) {
                document.getElementById('article-access-error').classList.remove('hidden');
            } finally {
                submitButton.disabled = false;
            }
        });

        document.getElementById('add-article-form').addEventListener('submit', function(e) {
            e.preventDefault();
            if (!articleEditorAuthorized) {
                showToast('Akses Diperlukan', 'Verifikasi password sebelum menambahkan artikel.');
                return;
            }
            const title = document.getElementById('art-title').value.trim();
            const category = document.getElementById('art-category').value;
            const excerpt = document.getElementById('art-excerpt').value.trim();
            const content = document.getElementById('art-content').value.trim();

            if (!title || !excerpt || !content) return;

            const newPost = {
                id: Date.now(),
                title,
                category,
                date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
                readTime: Math.max(2, Math.ceil(content.split(' ').length / 150)) + ' Menit Baca',
                excerpt,
                content
            };

            blogArticles.unshift(newPost);

            // Persist custom articles
            try {
                const existingCustom = JSON.parse(localStorage.getItem('fiky_custom_articles') || '[]');
                existingCustom.unshift(newPost);
                localStorage.setItem('fiky_custom_articles', JSON.stringify(existingCustom));
            } catch (err) {
                console.warn('Storage error:', err);
            }

            this.reset();
            toggleNewArticleForm();
            setBlogCategory('Semua');
            showToast('Artikel Dipublikasikan', 'Insight baru Anda berhasil ditambahkan ke halaman Blog.');
        });

        function openArticleModal(id) {
            const article = blogArticles.find(a => a.id === id);
            if (!article) return;

            document.getElementById('modal-art-category').textContent = article.category;
            document.getElementById('modal-art-title').textContent = article.title;
            document.getElementById('modal-art-meta').textContent = `Ditulis oleh Fiky Alannuari · ${article.date} · ${article.readTime}`;
            document.getElementById('modal-art-body').textContent = article.content;

            const modal = document.getElementById('article-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeArticleModal() {
            const modal = document.getElementById('article-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // =========================================================================
        // 6. CONTACT & CLIPBOARD ACTIONS
        // =========================================================================
        function copyEmailAddress() {
            const email = 'fiky25alannuari@gmail.com';
            const tempInput = document.createElement('input');
            tempInput.value = email;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);

            showToast('Email Disalin', 'fiky25alannuari@gmail.com berhasil disalin ke clipboard.');
        }

        function sendContactVia(channel) {
            const name = document.getElementById('contact-name').value.trim();
            const subject = document.getElementById('contact-subject').value;
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !message) {
                showToast('Lengkapi Form', 'Mohon isi nama dan pesan Anda terlebih dahulu.');
                return;
            }

            const formattedText = `Halo Fiky Alannuari,\n\nPerkenalkan saya ${name}.\nTopik: ${subject}\n\nPesan:\n${message}`;

            if (channel === 'whatsapp') {
                const waUrl = `https://wa.me/6281387926814?text=${encodeURIComponent(formattedText)}`;
                window.open(waUrl, '_blank', 'noopener,noreferrer');
            } else {
                const mailUrl = `mailto:fiky25alannuari@gmail.com?subject=${encodeURIComponent('[Portofolio] ' + subject + ' - ' + name)}&body=${encodeURIComponent(formattedText)}`;
                window.location.href = mailUrl;
            }
        }

        // =========================================================================
        // 7. UTILITIES (TOAST & XSS ESCAPE)
        // =========================================================================
        let toastTimeout;
        function showToast(title, message) {
            const toast = document.getElementById('toast-notification');
            document.getElementById('toast-title').textContent = title;
            document.getElementById('toast-message').textContent = message;

            toast.classList.remove('translate-y-24', 'opacity-0');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 3500);
        }

        function escapeHTML(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }

        // Initialize default active tab & render initial blog posts
        window.addEventListener('DOMContentLoaded', () => {
            switchTab('beranda');
            renderBlogPosts();
        });
