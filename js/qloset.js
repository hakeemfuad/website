document.addEventListener('DOMContentLoaded', function () {

    const swiper = new Swiper('.swiper-container', {
        loop: true,
        slidesPerView: 'auto',
        spaceBetween: 30,
        centeredSlides: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
    });

    const searchBar = document.querySelector('.search-bar');
    const searchOverlay = document.getElementById('search-overlay');
    const body = document.body;
    const searchInputWrapper = document.querySelector('.search-input-wrapper');

    searchBar.addEventListener('focus', function () {
        body.classList.add('search-active');
        searchInputWrapper.classList.add('search-active');
    });

    searchBar.addEventListener('blur', function () {
        body.classList.remove('search-active');
        searchInputWrapper.classList.remove('search-active');
    });

    searchOverlay.addEventListener('click', function () {
        searchBar.blur();
    });
    const hamburger = document.getElementById('hamburger-menu');
    hamburger.addEventListener('click', function () {
        console.log('hamburger menu clicked');
    });
});