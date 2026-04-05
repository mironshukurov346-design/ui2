// Burger menu
(function () {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');
    const headerRight = document.querySelector('.header__right');

    // overlay
    const overlay = document.createElement('div');
    overlay.className = 'burger-overlay';
    document.body.appendChild(overlay);

    function toggleMenu() {
        const isOpen = burger.classList.toggle('active');
        nav.classList.toggle('active');
        headerRight.classList.toggle('active');
        overlay.classList.toggle('active');
        burger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    function closeMenu() {
        burger.classList.remove('active');
        nav.classList.remove('active');
        headerRight.classList.remove('active');
        overlay.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    burger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', closeMenu);
    nav.querySelectorAll('.nav__a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });
})();

// Formats "more" button
(function () {
    var btn = document.querySelector('.formats__more-btn');
    var grid = document.querySelector('.formats__grid');
    if (btn && grid) {
        btn.addEventListener('click', function () {
            grid.classList.add('show-all');
            btn.classList.add('hidden');
        });
    }
})();

// FAQ accordion
(function () {
    var items = document.querySelectorAll('.faq__item');
    items.forEach(function (item) {
        item.querySelector('.faq__question').addEventListener('click', function () {
            var answer = item.nextElementSibling;
            var isOpen = item.classList.contains('active');
            items.forEach(function (i) {
                i.classList.remove('active');
                i.nextElementSibling.classList.remove('active');
            });
            if (!isOpen) {
                item.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
})();

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    freeMode: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});
