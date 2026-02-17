/* ==========================================
   Bhandardara Tours Tourism - JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // STICKY NAVBAR
    // ==========================================

    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================

    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ==========================================
    // ACTIVE NAV LINK ON SCROLL
    // ==========================================

    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        var scrollY = window.scrollY + 150;
        var currentSection = '';

        sections.forEach(function(section) {
            var sectionTop = section.offsetTop - 100;
            var sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // If at bottom of page, activate last section
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
            currentSection = 'contact';
        }

        if (currentSection) {
            navLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + currentSection) {
                    link.classList.add('active');
                }
            });
        }
    }

    window.addEventListener('scroll', updateActiveNav);

    // ==========================================
    // GALLERY LIGHTBOX
    // ==========================================

    var galleryItems = document.querySelectorAll('.gallery-item');
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxClose = document.getElementById('lightboxClose');
    var lightboxPrev = document.getElementById('lightboxPrev');
    var lightboxNext = document.getElementById('lightboxNext');
    var currentIndex = 0;
    var galleryImages = [];

    // Collect all gallery image sources
    galleryItems.forEach(function(item, index) {
        var img = item.querySelector('img');
        if (img) {
            galleryImages.push(img.src);
            item.addEventListener('click', function() {
                currentIndex = index;
                openLightbox(galleryImages[currentIndex]);
            });
        }
    });

    function openLightbox(src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentIndex];
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentIndex];
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrev);
    lightboxNext.addEventListener('click', showNext);

    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

    // ==========================================
    // BOOKING FORM
    // ==========================================

    var bookingForm = document.getElementById('bookingForm');
    var successModal = document.getElementById('successModal');
    var modalClose = document.getElementById('modalClose');

    // Set minimum date to today
    var dateInput = document.getElementById('date');
    var today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        var name = document.getElementById('name').value.trim();
        var mobile = document.getElementById('mobile').value.trim();
        var date = document.getElementById('date').value;
        var guests = document.getElementById('guests').value;

        // Basic validation
        if (!name || !mobile || !date || !guests) {
            alert('कृपया सर्व आवश्यक फील्ड भरा / Please fill all required fields');
            return;
        }

        // Mobile number validation
        if (!/^[0-9]{10}$/.test(mobile)) {
            alert('कृपया वैध 10 अंकी मोबाईल नंबर टाका / Please enter a valid 10-digit mobile number');
            return;
        }

        // Show success modal
        successModal.classList.add('active');
        
        // Reset form
        bookingForm.reset();
    });

    modalClose.addEventListener('click', function() {
        successModal.classList.remove('active');
    });

    // Close modal on outside click
    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });

    // ==========================================
    // SCROLL REVEAL ANIMATION
    // ==========================================

    var revealElements = document.querySelectorAll('.section-header, .about-content, .service-card, .gallery-grid, .booking-wrapper, .contact-cards, .contact-map');

    revealElements.forEach(function(el) {
        el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function(el) {
        observer.observe(el);
    });

    // ==========================================
    // SMOOTH SCROLL (fallback for older browsers)
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                var offset = 80;
                var targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
