/* =========================================================
   AMANA SYARIAH — SCRIPT.JS
   Satu JavaScript untuk index.html dan produk.html
   Aman digunakan walaupun elemen tertentu tidak ada.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       1. NAVBAR
       ===================================================== */

    var navbar = document.getElementById("navbar");

    if (navbar) {

        function handleNavbarScroll() {
            if (window.scrollY > 12) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }

        window.addEventListener("scroll", handleNavbarScroll);
        handleNavbarScroll();
    }


    /* =====================================================
       2. HAMBURGER MENU
       ===================================================== */

    var hamburger = document.getElementById("hamburger");
    var navMenu = document.getElementById("navMenu");

    if (hamburger && navMenu) {

        hamburger.addEventListener("click", function () {

            var isOpen = navMenu.classList.toggle("open");

            hamburger.classList.toggle("open", isOpen);

            hamburger.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );
        });

        var navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("open");
                hamburger.classList.remove("open");

                hamburger.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });

        });
    }


    /* =====================================================
       3. SMOOTH SCROLL
       ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

        anchor.addEventListener("click", function (e) {

            var targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            var target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            e.preventDefault();

            var navbarHeight = navbar
                ? navbar.offsetHeight
                : 0;

            var targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });


    /* =====================================================
       4. SALDO DIGITAL — INDEX.HTML
       ===================================================== */

    var toggleBalance =
        document.getElementById("toggleBalance");

    var balanceAmount =
        document.getElementById("balanceAmount");

    if (toggleBalance && balanceAmount) {

        var balanceVisible = true;

        toggleBalance.addEventListener("click", function () {

            balanceVisible = !balanceVisible;

            if (balanceVisible) {

                balanceAmount.textContent =
                    balanceAmount.getAttribute("data-balance") ||
                    "Rp 0";

                toggleBalance.textContent = "👁️";

                toggleBalance.setAttribute(
                    "aria-label",
                    "Sembunyikan saldo"
                );

            } else {

                balanceAmount.textContent = "••••••••";

                toggleBalance.textContent = "🙈";

                toggleBalance.setAttribute(
                    "aria-label",
                    "Tampilkan saldo"
                );
            }

        });
    }


    /* =====================================================
       5. SALDO / INFO DIGITAL — PRODUK.HTML
       ===================================================== */

    var balanceToggle =
        document.querySelector(".balance-toggle");

    var cardBalance =
        document.querySelector(".card-balance");

    if (balanceToggle && cardBalance) {

        var originalBalance =
            cardBalance.getAttribute("data-value") ||
            cardBalance.textContent;

        var balanceHidden = false;

        balanceToggle.addEventListener("click", function () {

            balanceHidden = !balanceHidden;

            if (balanceHidden) {

                cardBalance.textContent = "••••••••";

                balanceToggle.textContent = "🙈";

                balanceToggle.setAttribute(
                    "aria-label",
                    "Tampilkan informasi"
                );

            } else {

                cardBalance.textContent = originalBalance;

                balanceToggle.textContent = "👁️";

                balanceToggle.setAttribute(
                    "aria-label",
                    "Sembunyikan informasi"
                );
            }

        });
    }

    /* =====================================================
       6. REVEAL ANIMATION
       ===================================================== */

    var revealElements =
        document.querySelectorAll(".reveal");

    if (revealElements.length) {

        if ("IntersectionObserver" in window) {

            var revealObserver =
                new IntersectionObserver(
                    function (entries) {

                        entries.forEach(function (entry) {

                            if (entry.isIntersecting) {

                                entry.target.classList.add(
                                    "in-view"
                                );

                                revealObserver.unobserve(
                                    entry.target
                                );
                            }

                        });

                    },
                    {
                        threshold: 0.15
                    }
                );

            revealElements.forEach(function (element) {

                revealObserver.observe(element);

            });

        } else {

            revealElements.forEach(function (element) {

                element.classList.add("in-view");

            });
        }
    }


    /* =====================================================
       7. STATISTIK
       ===================================================== */

    var statNumbers =
        document.querySelectorAll(".stat-number");

    var statsSection =
        document.querySelector(".stats-section");

    if (
        statsSection &&
        statNumbers.length &&
        "IntersectionObserver" in window
    ) {

        var statsAnimated = false;

        var statsObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(function (entry) {

                        if (
                            entry.isIntersecting &&
                            !statsAnimated
                        ) {

                            statsAnimated = true;

                            statNumbers.forEach(
                                animateCount
                            );

                            statsObserver.unobserve(
                                entry.target
                            );
                        }

                    });

                },
                {
                    threshold: 0.3
                }
            );

        statsObserver.observe(statsSection);

    }


    function animateCount(element) {

        var target =
            parseInt(
                element.getAttribute("data-count"),
                10
            ) || 0;

        var current = 0;
        var duration = 1200;
        var startTime = null;

        function update(timestamp) {

            if (!startTime) {
                startTime = timestamp;
            }

            var progress =
                Math.min(
                    (timestamp - startTime) / duration,
                    1
                );

            current =
                Math.floor(progress * target);

            element.textContent = current;

            if (progress < 1) {

                requestAnimationFrame(update);

            } else {

                element.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }


    /* =====================================================
       8. DATA PRODUK
       ===================================================== */

    var PRODUCTS = [

        {
            id: "tabungan-syariah",
            kategori: "tabungan",
            kategoriLabel: "Tabungan",
            icon: "💰",
            nama: "Tabungan Syariah",
            deskripsi:
                "Simpan dana Anda dengan nyaman dan sesuai prinsip syariah.",
            fitur: [
                "Akad sesuai syariah",
                "Pengelolaan transparan",
                "Akses digital 24 jam"
            ],
            keunggulan:
                "Tanpa biaya administrasi bulanan untuk saldo minimum."
        },

        {
            id: "tabungan-pelajar",
            kategori: "tabungan",
            kategoriLabel: "Tabungan",
            icon: "🎓",
            nama: "Tabungan Pelajar",
            deskripsi:
                "Membiasakan generasi muda menabung sejak dini secara syariah.",
            fitur: [
                "Setoran awal ringan",
                "Kartu pelajar khusus",
                "Fitur target tabungan"
            ],
            keunggulan:
                "Cocok untuk orang tua yang ingin mengajarkan anak menabung."
        },

        {
            id: "pembiayaan-rumah",
            kategori: "pembiayaan",
            kategoriLabel: "Pembiayaan",
            icon: "🏠",
            nama: "Pembiayaan Rumah",
            deskripsi:
                "Wujudkan rumah idaman dengan skema pembiayaan syariah.",
            fitur: [
                "Akad murabahah",
                "Angsuran tetap",
                "Tenor fleksibel"
            ],
            keunggulan:
                "Simulasi angsuran transparan sejak awal akad."
        },

        {
            id: "pembiayaan-kendaraan",
            kategori: "pembiayaan",
            kategoriLabel: "Pembiayaan",
            icon: "🚗",
            nama: "Pembiayaan Kendaraan",
            deskripsi:
                "Miliki kendaraan baru maupun bekas dengan cara yang syariah.",
            fitur: [
                "Proses cepat",
                "Uang muka ringan",
                "Bebas denda tersembunyi"
            ],
            keunggulan:
                "Pilihan tenor 1–5 tahun sesuai kemampuan Anda."
        },

        {
            id: "investasi-syariah",
            kategori: "investasi",
            kategoriLabel: "Investasi",
            icon: "📈",
            nama: "Investasi Syariah",
            deskripsi:
                "Kembangkan dana Anda melalui instrumen investasi yang halal.",
            fitur: [
                "Portofolio terkurasi",
                "Laporan berkala",
                "Akad mudharabah"
            ],
            keunggulan:
                "Pilihan profil risiko konservatif hingga moderat."
        },

        {
            id: "zakat-wakaf",
            kategori: "zakat",
            kategoriLabel: "Zakat & Wakaf",
            icon: "🤲",
            nama: "Zakat & Wakaf Digital",
            deskripsi:
                "Tunaikan zakat dan wakaf dengan mudah, aman, dan tercatat rapi.",
            fitur: [
                "Kalkulator zakat",
                "Bukti setor digital",
                "Penyaluran ke mitra terpercaya"
            ],
            keunggulan:
                "Riwayat donasi dapat diunduh kapan saja."
        }

    ];


    /* =====================================================
       9. PRODUK — RENDER CARD
       ===================================================== */

    var productGrid =
        document.querySelector("[data-product-grid]");

    if (productGrid) {

        renderProductCards();

    }


    function renderProductCards() {

        var html = PRODUCTS.map(function (product) {

            var fiturHTML =
                product.fitur.map(function (fitur) {

                    return "<li>" + fitur + "</li>";

                }).join("");

            return `
                <article
                    class="product-card reveal"
                    data-id="${product.id}"
                    data-kategori="${product.kategori}"
                    data-nama="${product.nama.toLowerCase()}"
                >

                    <div class="icon-badge">
                        ${product.icon}
                    </div>

                    <div class="product-kategori">
                        ${product.kategoriLabel}
                    </div>

                    <h3>${product.nama}</h3>

                    <p class="product-desc">
                        ${product.deskripsi}
                    </p>

                    <ul class="product-fitur">
                        ${fiturHTML}
                    </ul>

                    <button
                        class="btn btn-outline"
                        type="button"
                        data-detail-btn
                    >
                        Lihat Detail →
                    </button>

                </article>
            `;

        }).join("");

        productGrid.innerHTML = html;

        attachDetailButtons();
        observeNewRevealElements();
    }


    /* =====================================================
       10. REVEAL UNTUK CARD PRODUK BARU
       ===================================================== */

    function observeNewRevealElements() {

        var newElements =
            productGrid.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {

            newElements.forEach(function (element) {

                element.classList.add("in-view");

            });

            return;
        }

        var observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "in-view"
                            );

                            observer.unobserve(
                                entry.target
                            );
                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );

        newElements.forEach(function (element) {

            observer.observe(element);

        });
    }


    /* =====================================================
       11. FILTER PRODUK
       ===================================================== */

    var filterTabs =
        document.querySelectorAll(
            "[data-filter-tab]"
        );

    var searchInput =
        document.querySelector(
            "[data-product-search]"
        );

    if (filterTabs.length) {

        filterTabs.forEach(function (tab) {

            tab.addEventListener("click", function () {

                filterTabs.forEach(function (item) {

                    item.classList.remove("active");

                });

                tab.classList.add("active");

                applyFilters();

            });

        });
    }


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            applyFilters
        );
    }


   function applyFilters() {

    if (!productGrid) {
        return;
    }

    var activeTab =
        document.querySelector(
            "[data-filter-tab].active"
        );

    var kategori =
        activeTab
            ? activeTab.getAttribute("data-filter-tab")
            : "semua";

    var keyword =
        searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

    var cards =
        productGrid.querySelectorAll(".product-card");

    var visibleCount = 0;

    cards.forEach(function (card) {

        var cardKategori =
            card.getAttribute("data-kategori");

        var cardNama =
            card.getAttribute("data-nama");

        var cocokKategori =
            kategori === "semua" ||
            cardKategori === kategori;

        var cocokSearch =
            keyword === "" ||
            cardNama.indexOf(keyword) !== -1;

        var tampil =
            cocokKategori &&
            cocokSearch;

        // Tampilkan / sembunyikan langsung
        card.style.display = tampil ? "" : "none";

        if (tampil) {
            visibleCount++;
        }

    });

    var emptyState =
        document.querySelector(
            "[data-empty-state]"
        );

    if (emptyState) {

        emptyState.style.display =
            visibleCount === 0 ? "block" : "none";

    }
}

    /* =====================================================
       12. MODAL PRODUK
       ===================================================== */

    var productModal =
        document.querySelector(
            "[data-product-modal]"
        );

    if (productModal) {

        productModal.addEventListener(
            "click",
            function (e) {

                if (
                    e.target === productModal ||
                    e.target.closest(
                        "[data-modal-close]"
                    )
                ) {

                    closeModal(productModal);

                }

            }
        );
    }


    function attachDetailButtons() {

        document.querySelectorAll(
            "[data-detail-btn]"
        ).forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    var card =
                        button.closest(
                            ".product-card"
                        );

                    if (!card) {
                        return;
                    }

                    var id =
                        card.getAttribute(
                            "data-id"
                        );

                    var product =
                        PRODUCTS.find(
                            function (item) {
                                return item.id === id;
                            }
                        );

                    if (product) {

                        openProductModal(product);

                    }

                }
            );

        });
    }


    function openProductModal(product) {

        if (!productModal) {
            return;
        }

        var kategori =
            productModal.querySelector(
                "[data-modal-kategori]"
            );

        var nama =
            productModal.querySelector(
                "[data-modal-nama]"
            );

        var desc =
            productModal.querySelector(
                "[data-modal-desc]"
            );

        var keunggulan =
            productModal.querySelector(
                "[data-modal-keunggulan]"
            );

        var fitur =
            productModal.querySelector(
                "[data-modal-fitur]"
            );

        if (kategori) {
            kategori.textContent =
                product.kategoriLabel;
        }

        if (nama) {
            nama.textContent =
                product.nama;
        }

        if (desc) {
            desc.textContent =
                product.deskripsi;
        }

        if (keunggulan) {
            keunggulan.textContent =
                product.keunggulan;
        }

        if (fitur) {

            fitur.innerHTML =
                product.fitur.map(function (item) {

                    return "<li>" + item + "</li>";

                }).join("");
        }

        openModal(productModal);
    }


    /* =====================================================
       13. MODAL GENERIK
       ===================================================== */

    document.querySelectorAll(
        "[data-open-modal]"
    ).forEach(function (button) {

        button.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                var selector =
                    button.getAttribute(
                        "data-open-modal"
                    );

                if (!selector) {
                    return;
                }

                var modal =
                    document.querySelector(
                        selector
                    );

                if (modal) {

                    openModal(modal);

                }

            }
        );
    });


    document.querySelectorAll(
        ".modal-overlay"
    ).forEach(function (overlay) {

        overlay.addEventListener(
            "click",
            function (e) {

                if (
                    e.target === overlay ||
                    e.target.closest(
                        "[data-modal-close]"
                    )
                ) {

                    closeModal(overlay);

                }

            }
        );

    });


    function openModal(modal) {

        if (!modal) {
            return;
        }

        modal.classList.add("active");
        modal.classList.add("is-open");

        document.body.style.overflow = "hidden";
    }


    function closeModal(modal) {

        if (!modal) {
            return;
        }

        modal.classList.remove("active");
        modal.classList.remove("is-open");

        document.body.style.overflow = "";
    }


    /* =====================================================
       14. TOMBOL LOGIN INDEX.HTML
       ===================================================== */

    var loginBtn =
        document.getElementById("loginBtn");

    if (loginBtn) {

        loginBtn.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                var modal =
                    document.getElementById(
                        "modalOverlay"
                    );

                if (modal) {

                    var title =
                        document.getElementById(
                            "modalTitle"
                        );

                    var body =
                        document.getElementById(
                            "modalBody"
                        );

                    if (title) {
                        title.textContent =
                            "Login Nasabah";
                    }

                    if (body) {
                        body.textContent =
                            "Ini adalah proyek demo. Fitur login belum terhubung ke sistem sungguhan.";
                    }

                    openModal(modal);
                }

            }
        );
    }


    /* =====================================================
       15. MODAL INDEX.HTML
       ===================================================== */

    var modalOverlay =
        document.getElementById(
            "modalOverlay"
        );

    var modalClose =
        document.getElementById(
            "modalClose"
        );

    if (modalClose && modalOverlay) {

        modalClose.addEventListener(
            "click",
            function () {

                closeModal(modalOverlay);

            }
        );
    }


    /* =====================================================
       16. TOMBOL "PELAJARI" INDEX.HTML
       ===================================================== */

    document.querySelectorAll(
        ".product-card .link-arrow"
    ).forEach(function (button) {

        button.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                var card =
                    button.closest(
                        ".product-card"
                    );

                if (!card) {
                    return;
                }

                var titleElement =
                    card.querySelector("h3");

                if (!titleElement) {
                    return;
                }

                var title =
                    titleElement.textContent;

                if (modalOverlay) {

                    var titleBox =
                        document.getElementById(
                            "modalTitle"
                        );

                    var bodyBox =
                        document.getElementById(
                            "modalBody"
                        );

                    if (titleBox) {
                        titleBox.textContent =
                            title;
                    }

                    if (bodyBox) {
                        bodyBox.textContent =
                            'Ini adalah proyek demo/portofolio. Detail produk "' +
                            title +
                            '" akan ditampilkan di versi produksi.';
                    }

                    openModal(modalOverlay);
                }

            }
        );
    });


    /* =====================================================
       17. TUTUP MODAL DENGAN ESC
       ===================================================== */

    document.addEventListener(
        "keydown",
        function (e) {

            if (e.key !== "Escape") {
                return;
            }

            document.querySelectorAll(
                ".modal-overlay"
            ).forEach(function (modal) {

                closeModal(modal);

            });

        }
    );


    /* =====================================================
       18. FORM KONTAK — INDEX.HTML
       ===================================================== */

    var contactForm =
        document.getElementById(
            "contactForm"
        );

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();

                var nameInput =
                    document.getElementById("name");

                var emailInput =
                    document.getElementById("email");

                var messageInput =
                    document.getElementById("message");

                if (
                    !nameInput ||
                    !emailInput ||
                    !messageInput
                ) {
                    return;
                }

                var name =
                    nameInput.value.trim();

                var email =
                    emailInput.value.trim();

                var message =
                    messageInput.value.trim();

                var validName =
                    setFieldError(
                        "name",
                        "errName",
                        name.length < 2
                            ? "Nama minimal 2 karakter."
                            : ""
                    );

                var validEmail =
                    setFieldError(
                        "email",
                        "errEmail",
                        !isValidEmail(email)
                            ? "Format email tidak valid."
                            : ""
                    );

                var validMessage =
                    setFieldError(
                        "message",
                        "errMessage",
                        message.length < 5
                            ? "Pesan minimal 5 karakter."
                            : ""
                    );

                if (
                    validName &&
                    validEmail &&
                    validMessage
                ) {

                    if (
                        modalOverlay &&
                        document.getElementById(
                            "modalTitle"
                        ) &&
                        document.getElementById(
                            "modalBody"
                        )
                    ) {

                        document.getElementById(
                            "modalTitle"
                        ).textContent =
                            "Pesan Terkirim";

                        document.getElementById(
                            "modalBody"
                        ).textContent =
                            "Terima kasih, " +
                            name +
                            "! Pesan Anda telah kami terima. Ini masih simulasi dan belum terhubung ke server.";

                        openModal(modalOverlay);

                    }

                    contactForm.reset();
                }

            }
        );
    }


    /* =====================================================
       19. VALIDASI EMAIL
       ===================================================== */

    function isValidEmail(value) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    }


    /* =====================================================
       20. PESAN ERROR FORM
       ===================================================== */

    function setFieldError(
        inputId,
        errorId,
        message
    ) {

        var input =
            document.getElementById(inputId);

        var errorElement =
            document.getElementById(errorId);

        if (!input || !errorElement) {
            return false;
        }

        var group =
            input.closest(".form-group");

        if (message) {

            if (group) {
                group.classList.add("invalid");
            }

            errorElement.textContent =
                message;

            return false;

        } else {

            if (group) {
                group.classList.remove("invalid");
            }

            errorElement.textContent = "";

            return true;
        }
    }

});