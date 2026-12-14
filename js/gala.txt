document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SELECTORS --- //
    const siteContainer = document.getElementById('site-container'); // <-- Get the new container
    const pageWrapper = document.getElementById('page-wrapper');
    const rsvpButton = document.getElementById('rsvp-button');
    const modalOverlay = document.getElementById('rsvp-modal-overlay');
    const rsvpModal = document.getElementById('rsvp-modal');
    const dragArea = document.querySelector('.modal-drag-area')
    const hfLogoContainer = document.getElementById('hf-logo-anim-container');
    const galaLogoContainer = document.getElementById('gala-logo-anim-container');
    const galaLogoImage = galaLogoContainer.querySelector('img');
    const hfLogoHeader = document.getElementById('hf-logo-header');
    const galaLogoHeader = document.getElementById('gala-logo-header');
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const rsvpForm = document.getElementById('rsvp-form');

    // --- FADE-IN ON LOAD --- //
    if (siteContainer) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            siteContainer.style.opacity = '1'; // <-- Target the container
          });
        });
    }

    // --- LAZY LOADING LOGIC --- //
    const lazyMedia = document.querySelectorAll('.lazy-media');
    const mediaObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const media = entry.target;
                const src = media.getAttribute('data-src');
                if (media.tagName === 'VIDEO') {
                    const sourceElement = media.getElementsByTagName('source')[0];
                    if (sourceElement) {
                        sourceElement.src = src;
                        media.load();
                    }
                } else {
                    media.src = src;
                }
                observer.unobserve(media);
            }
        });
    }, { rootMargin: '200px' });
    lazyMedia.forEach(media => mediaObserver.observe(media));

    // --- NAVIGATION FUNCTION --- //
    function navigateToPage(url) {
        if (siteContainer) {
            siteContainer.style.opacity = '0'; // <-- Target the container
        }
        setTimeout(() => {
            window.location.href = url;
        }, 1000);
    }

    const pageLinks = document.querySelectorAll('[data-page-link]');
    pageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const destination = link.getAttribute('data-page-link');
            navigateToPage(destination);
        });
    });

    // --- SCROLL ANIMATION VARIABLES --- //
    const scrollThreshold = 1;
    let mainAnimationTriggered = false;
    const backgroundChangethreshold = 800;
    let backgroundChangeTriggered = false;
    const originalGalaLogoSrc = '/website elements/gala-logo.svg';
    const blackGalaLogoSrc = '/website elements/gala-logo-black.svg';
    const originalHfLogoSrc = '/website elements/hf-logo.svg';
    const blackHfLogoSrc = '/website elements/hf-logo-black.svg';
    let headerAnimationTriggered = false;
    let logoAnimationTimer;

    // --- RSVP BUTTON VISIBILITY ON LOAD --- //
    setTimeout(() => {
        if (rsvpButton) {
            rsvpButton.classList.remove('is-hidden');
        }
    }, 100);

    // --- SCROLL-BASED ANIMATIONS --- //
    window.addEventListener('scroll', () => {
        // Main page logo animation
        if (window.scrollY >= scrollThreshold && !mainAnimationTriggered) {
            mainAnimationTriggered = true;
            clearTimeout(logoAnimationTimer);
            hfLogoContainer.classList.remove('is-active');
            hfLogoContainer.classList.add('is-exiting');
            logoAnimationTimer = setTimeout(() => {
                galaLogoContainer.classList.add('is-active');
            }, 100);
        } else if (window.scrollY < scrollThreshold && mainAnimationTriggered) {
            mainAnimationTriggered = false;
            clearTimeout(logoAnimationTimer);
            galaLogoContainer.classList.remove('is-active');
            logoAnimationTimer = setTimeout(() => {
                hfLogoContainer.classList.remove('is-exiting');
                hfLogoContainer.classList.add('is-active');
            }, 100);
        }

        // Header logo animation
        if (window.scrollY >= scrollThreshold && !headerAnimationTriggered) {
            galaLogoHeader.classList.add('is-exiting');
            hfLogoHeader.classList.add('is-active');
            headerAnimationTriggered = true;
        } else if (window.scrollY < scrollThreshold && headerAnimationTriggered) {
            galaLogoHeader.classList.remove('is-exiting');
            hfLogoHeader.classList.remove('is-active');
            headerAnimationTriggered = false;
        }
        //BACKGROUND AND LOGO COLOR CHANGE
        if (window.scrollY >= backgroundChangethreshold && !backgroundChangeTriggered) {
            backgroundChangeTriggered = true;
            document.body.classList.add('white-background');
            if (galaLogoImage) {
                galaLogoImage.src = blackGalaLogoSrc;
            }
            if (hfLogoHeader) {
                hfLogoHeader.src = blackHfLogoSrc;
            }
            if (hamburgerMenu) {
                hamburgerMenu.classList.add('is-black');
            }
        } else if (window.scrollY < backgroundChangethreshold && backgroundChangeTriggered) {
            backgroundChangeTriggered = false;
            document.body.classList.remove('white-background');
            if (galaLogoImage) {
                galaLogoImage.src = originalGalaLogoSrc;
            }
            if (hfLogoHeader) {
                hfLogoHeader.src = originalHfLogoSrc;
            }
            if (hamburgerMenu) {
                hamburgerMenu.classList.remove ('is-black');
            }
        }
    });

    // --- RSVP MODAL AND BUTTON HANDLING --- //
    let scrollTimer;
    window.addEventListener('scroll', () => {
        if (rsvpButton && !rsvpButton.classList.contains('is-hidden')) {
            rsvpButton.classList.add('is-hidden');
        }
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            if (rsvpButton) {
                rsvpButton.classList.remove('is-hidden');
            }
        }, 600);
    });

    if (rsvpButton) {
        rsvpButton.addEventListener('click', () => {
            modalOverlay.classList.add('is-active');
            document.body.classList.add('modal-open');
            pageWrapper.classList.add('is-shrunken');
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (event) => {
            if (event.target === modalOverlay) {
                closeModal();
            }
        });
    }

    function closeModal() {
        if (modalOverlay) modalOverlay.classList.remove('is-active');
        document.body.classList.remove('modal-open');
        if (pageWrapper) pageWrapper.classList.remove('is-shrunken');

        if (rsvpModal) {
            rsvpModal.style.transform = '';
            rsvpModal.style.transition = '';
        }
        if (pageWrapper) {
            pageWrapper.style.transform = '';
            pageWrapper.style.transition = '';
            pageWrapper.style.borderRadius = '';
        }
    }

    // --- SWIPE-TO-CLOSE FUNCTIONALITY --- //
    let isDragging = false;
    let startY;
    let startHeight;
    const onDragStart = (y) => {
        isDragging = true;
        startY = y;
        startHeight = rsvpModal.offsetHeight;
        rsvpModal.style.transition = 'none';
        pageWrapper.style.transition = 'none';
    };
    const onDragMove = (y) => {
        if (!isDragging) return;
        const deltaY = y - startY;
        const upwardPullLimit = -50;
        const constrainedDeltaY = deltaY < upwardPullLimit ? upwardPullLimit : deltaY;
        rsvpModal.style.transform = `translateY(${constrainedDeltaY}px)`;
        if (deltaY > 0) {
            const isMobile = window.innerWidth <= 768;
            const minScale = isMobile ? 0.95 : 0.92;
            const maxBorderRadius = isMobile ? 15 : 20;
            const backgroundScale = minScale + (deltaY / startHeight) * (1 - minScale);
            const clampedScale = Math.min(backgroundScale, 1);
            pageWrapper.style.transform = `scale(${clampedScale})`;
            const borderRadius = maxBorderRadius * (1 - (clampedScale - minScale) / (1 - minScale));
            pageWrapper.style.borderRadius = `${Math.max(borderRadius, 0)}px`;
        }
    };
    const onDragEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        rsvpModal.style.transition = '';
        pageWrapper.style.transition = '';
        const currentTransformY = rsvpModal.style.transform.match(/translateY\(([^)]+)\)/);
        const deltaY = currentTransformY ? parseFloat(currentTransformY[1]) : 0;
        if (deltaY > startHeight / 3) {
            closeModal();
        } else {
            const isMobile = window.innerWidth <= 768;
            const minScale = isMobile ? 0.95 : 0.92;
            const maxBorderRadius = isMobile ? 15 : 20;
            rsvpModal.style.transform = 'translateY(0)';
            pageWrapper.style.transform = `scale(${minScale})`;
            pageWrapper.style.borderRadius = `${maxBorderRadius}px`;
        }
    };
    if (dragArea) {
        dragArea.addEventListener('mousedown', (e) => {
            e.preventDefault();
            onDragStart(e.pageY);
        });
        document.addEventListener('mousemove', (e) => onDragMove(e.pageY));
        document.addEventListener('mouseup', onDragEnd);
        dragArea.addEventListener('touchstart', (e) => {
            e.preventDefault();
            onDragStart(e.touches[0].pageY);
        }, { passive: false });
        document.addEventListener('touchmove', (e) => {
            if (isDragging) { e.preventDefault(); onDragMove(e.touches[0].pageY); }
        }, { passive: false });
        document.addEventListener('touchend', onDragEnd, { passive: true });
    }

    // --- HAMBURGER MENU FUNCTIONALITY --- //
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('is-active');
            menuOverlay.classList.toggle('is-open');
            document.body.classList.toggle('modal-open');
        });
    }

    // --- EMAILJS FORM SUBMISSION --- //
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const serviceID = 'service_thcotts';
            const templateID = 'template_ie4euel';
            const publicKey = 'YsbgJdsNK41YPsUgI';
            const templateParams = {
                firstName: this.querySelector('input[placeholder="First Name"]').value,
                lastName: this.querySelector('input[placeholder="Last Name"]').value,
                email: this.querySelector('input[placeholder="Email"]').value,
            };
            emailjs.send(serviceID, templateID, templateParams, publicKey)
                .then(function(response) { 
                    console.log('SUCCESS!', response.status, response.text);
                    closeModal();
                    const welcomeOverlay = document.getElementById('welcome-overlay');
                    setTimeout(() => {
                        welcomeOverlay.classList.add('is-active');
                        setTimeout(() => {
                            welcomeOverlay.classList.add('is-exiting');
                            setTimeout(() => {
                                welcomeOverlay.classList.remove('is-active', 'is-exiting');
                                rsvpForm.reset();
                            }, 800);
                        }, 2500);
                    }, 400);
                }, function(error) {
                    console.log('FAILED...', error);
                    alert('Sorry, there was an error sending your RSVP. Please try again.');
                });
        });
    }
});