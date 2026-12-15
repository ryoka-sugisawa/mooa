/* =========================
   ハンバーガーメニュー
========================= */

const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.header-nav');

if (hamburger && mobileNav) {

    function closeMenu() {

        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');

        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'メニューを開く');

    }

    hamburger.addEventListener('click', () => {

        const isOpen = hamburger.classList.toggle('active');

        mobileNav.classList.toggle('active', isOpen);

        hamburger.setAttribute('aria-expanded', isOpen);

        hamburger.setAttribute(
            'aria-label',
            isOpen ? 'メニューを閉じる' : 'メニューを開く'
        );

    });

    mobileNav.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', closeMenu);

    });

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape') {
            closeMenu();
        }

    });

    window.addEventListener('resize', () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

}