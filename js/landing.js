let isInitialized = false;

window.addEventListener('pageshow', () => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });

  if (isInitialized) {
    return;
  }

  const pageLinks = document.querySelectorAll('[data-page-link]');
  pageLinks.forEach(link => {
    const destination = link.getAttribute('data-page-link');
      link.addEventListener('click', (e) => {
          e.preventDefault();
          navigateToPage(destination);
      });
  });

  const swiper = new Swiper('.swiper', {
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      loop: false,
      mousewheel: {
        forceToAxis: true,
      },
      coverflowEffect: {
          rotate: 50,
          stretch: 0,
          depth: 150,
          modifier: 1,
          slideShadows: true,
      },
      pagination: {
          el: '.swiper-pagination',
          dynamicBullets: true,
        },
});
const swiperContainer = document.querySelector ('.swiper');
swiperContainer.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    e.preventDefault();
  }
}, { passive: false });

  const menuButton = document.querySelector('.menu-button');
  const menuOverlay = document.querySelector('.menu-overlay');
  const menuCloseButton = document.querySelector('.menu-close-button');

  // Make button visible immediately
  if (menuButton) {
    menuButton.classList.add('loaded');
  }

  menuButton.addEventListener('click', () => {
    menuOverlay.classList.toggle('active');
    menuButton.classList.toggle('active');
  });

  if (menuCloseButton) {
    menuCloseButton.addEventListener('click', () => {
      menuOverlay.classList.remove('active');
    });
  }

  menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay) {
      menuOverlay.classList.remove('active');
    }
  });

isInitialized = true;
});

function navigateToPage(url) {
  // This class handles the fade-out animation
  document.body.style.opacity = '0';
  setTimeout(() => {
      window.location.href = url;
  }, 1000); // 1.0s delay to match your CSS
}