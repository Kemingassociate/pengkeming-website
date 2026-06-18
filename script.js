/* ============================================
   彭科明个人网站 — 交互逻辑
   ============================================ */

(function () {
    'use strict';

    // === Bilingual Toggle ===
    const langCN = document.getElementById('langCN');
    const langEN = document.getElementById('langEN');
    const body = document.body;
    const html = document.documentElement;

    function setLanguage(lang) {
        const isCN = lang === 'cn';
        body.classList.toggle('lang-cn', isCN);
        body.classList.toggle('lang-en', !isCN);
        html.lang = isCN ? 'zh-CN' : 'en';

        langCN.classList.toggle('active', isCN);
        langEN.classList.toggle('active', !isCN);

        // Update all elements with data-cn / data-en
        document.querySelectorAll('[data-cn][data-en]').forEach(function (el) {
            const text = isCN ? el.getAttribute('data-cn') : el.getAttribute('data-en');
            if (text !== null) {
                el.innerHTML = text;
            }
        });

        // Save preference
        try {
            localStorage.setItem('site-lang', lang);
        } catch (e) {}
    }

    // Initialize from storage or default to CN
    let savedLang = 'cn';
    try {
        savedLang = localStorage.getItem('site-lang') || 'cn';
    } catch (e) {}

    setLanguage(savedLang);

    langCN.addEventListener('click', function () { setLanguage('cn'); });
    langEN.addEventListener('click', function () { setLanguage('en'); });

    // === Navbar Scroll Effect ===
    const navbar = document.getElementById('navbar');
    let ticking = false;

    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });

    // === Active Nav Link on Scroll ===
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    function updateActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 100;

        sections.forEach(function (section) {
            const top = section.offsetTop;
            var height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            var href = link.getAttribute('href');
            if (href === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateActiveLink();
                ticking = false;
            });
            ticking = true;
        }
    });

    // === Mobile Menu ===
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    mobileToggle.addEventListener('click', function () {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // === Smooth Scroll for Anchor Links ===
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var offset = 72;
                var targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });

    // === Scroll Reveal Animations ===
    if ('IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Apply reveal to section content
        var revealElements = document.querySelectorAll(
            '.section-header, .about-grid, .interpreting-intro, .interp-highlights, ' +
            '.interp-table-section, .translation-intro, .translation-projects, ' +
            '.published-works, .client-logos, .testimonials-gallery, .cert-grid, ' +
            '.research-publications, .research-projects, .research-advisory, .contact-grid'
        );

        revealElements.forEach(function (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            revealObserver.observe(el);
        });
    }

    // === Table Row Hover Enhancement ===
    document.querySelectorAll('.data-table tbody tr').forEach(function (row) {
        row.style.transition = 'background 0.3s ease, color 0.3s ease';
    });

    // === Prevent body scroll when mobile menu open ===
    mobileToggle.addEventListener('click', function () {
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'auto';
        } else {
            document.body.style.overflow = 'hidden';
        }
    });

    // Reset body overflow on nav link click
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            document.body.style.overflow = 'auto';
        });
    });
})();
