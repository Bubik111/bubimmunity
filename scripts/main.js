document.addEventListener('DOMContentLoaded', () => {
    const app = window.InfoSehat || {};
    const KIDS_CONTENT = app.KIDS_CONTENT || {};

    // =========================================================
    // 1. Mobile Navigation Drawer (Escape + focus return)
    // =========================================================
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuIconOpen = document.getElementById('mobileMenuIconOpen');
    const mobileMenuIconClose = document.getElementById('mobileMenuIconClose');

    function setMobileMenuOpen(open, restoreFocus = false) {
        if (!mobileMenu || !mobileMenuButton) return;
        mobileMenu.classList.toggle('is-open', open);
        mobileMenuButton.setAttribute('aria-expanded', String(open));
        mobileMenuIconOpen.style.display = open ? 'none' : 'block';
        mobileMenuIconClose.style.display = open ? 'block' : 'none';
        if (!open && restoreFocus) {
            mobileMenuButton.focus();
        }
    }

    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', () => {
            const isOpen = mobileMenuButton.getAttribute('aria-expanded') === 'true';
            setMobileMenuOpen(!isOpen);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('is-open')) {
            setMobileMenuOpen(false, true);
        }
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    // =========================================================
    // 2. Scroll-Spy Navigasi Aktif (aria-current="location")
    // =========================================================
    const allNavLinks = document.querySelectorAll('[data-nav-link]');
    const trackedSections = ['home', 'data', 'hiv', 'napsza', 'bantuan']
        .map(id => document.getElementById(id))
        .filter(Boolean);

    function setActiveNav(sectionId) {
        allNavLinks.forEach(link => {
            const isMatch = link.dataset.navLink === sectionId;
            link.classList.toggle('is-active', isMatch);
            if (isMatch) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window && trackedSections.length > 0) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveNav(entry.target.id);
                }
            });
        }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

        trackedSections.forEach(sec => spyObserver.observe(sec));
    }

    // =========================================================
    // 3. Accordion (aria-expanded & zoom-safe display toggle)
    // =========================================================
    document.querySelectorAll('.accordion-button').forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const willOpen = button.getAttribute('aria-expanded') !== 'true';
            button.setAttribute('aria-expanded', String(willOpen));
            if (content) {
                content.classList.toggle('is-open', willOpen);
            }
        });
    });

    // =========================================================
    // 4. Mode Anak (Duolingo) <-> Mode Dewasa (Verdigris)
    // =========================================================
    const kidsTargets = document.querySelectorAll('[data-kids-key]');
    kidsTargets.forEach(el => {
        el.dataset.adultHtml = el.innerHTML;
    });

    const kidsModeToggle = document.getElementById('kidsModeToggle');
    let isKidsMode = localStorage.getItem('isKidsMode') === 'true';

    function applyKidsMode(enable, updateCharts = true) {
        isKidsMode = enable;
        document.body.classList.toggle('kids-mode', enable);

        if (kidsModeToggle) {
            kidsModeToggle.setAttribute('aria-pressed', String(enable));
            kidsModeToggle.textContent = enable ? 'Mode Dewasa' : 'Mode Anak';
        }

        kidsTargets.forEach(el => {
            const key = el.dataset.kidsKey;
            if (enable && Object.prototype.hasOwnProperty.call(KIDS_CONTENT, key)) {
                el.innerHTML = KIDS_CONTENT[key];
            } else if (el.dataset.adultHtml !== undefined) {
                el.innerHTML = el.dataset.adultHtml;
            }
        });

        if (updateCharts && app.Charts) {
            app.Charts.setKidsMode(enable);
        }
    }

    applyKidsMode(isKidsMode, false);

    if (app.Charts) {
        app.Charts.init(isKidsMode);
    }

    if (kidsModeToggle) {
        kidsModeToggle.addEventListener('click', () => {
            const nextState = !isKidsMode;
            applyKidsMode(nextState, true);
            localStorage.setItem('isKidsMode', String(nextState));
        });
    }
});
