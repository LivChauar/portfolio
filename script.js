// Fullscreen menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuButton = document.getElementById('header-menu-button');
    const nav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const headerName = document.querySelector('.header-name');
    const menuCloseButton = nav ? nav.querySelector('.menu-close') : null;
    
    function openMenu() {
        if (!nav || !menuButton) return;
        nav.classList.add('active');
        menuButton.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        if (!nav || !menuButton) return;
        nav.classList.remove('active');
        menuButton.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Toggle fullscreen menu
    if (menuButton && nav) {
        menuButton.addEventListener('click', function(e) {
            e.stopPropagation();
            if (nav.classList.contains('active')) closeMenu();
            else openMenu();
        });

        // Close menu when clicking a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMenu();
            });
        });

        // Close menu when clicking the close button
        if (menuCloseButton) {
            menuCloseButton.addEventListener('click', function() {
                closeMenu();
            });
        }

        // Close menu when clicking the backdrop
        nav.addEventListener('click', function(e) {
            if (e.target === nav) closeMenu();
        });

        // Close menu on ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                closeMenu();
            }
        });
    }
    
    // Smooth scroll for navigation links
    const header = document.querySelector('.main-header');
    const heroSection = document.querySelector('#hero');
    const aboutSection = document.querySelector('#about');
    
    // Header name button on scroll
    function handleHeaderScroll() {
        if (!heroSection || !headerName) return;
        
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.scrollY;
        
        if (scrollPosition > heroBottom - 100) {
            headerName.classList.add('scrolled');
        } else {
            headerName.classList.remove('scrolled');
        }
    }
    
    // Make header name clickable to scroll to top
    if (headerName) {
        headerName.addEventListener('click', function() {
            if (headerName.classList.contains('scrolled')) {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
    // Menu links now navigate to different pages - removed scroll-to-section interaction
    
    // Auto-activate navigation removed - menu links now navigate to different pages
    
    // Shapes scroll behavior (hero shapes only)
    const allShapes = document.querySelectorAll('.hero-shape');
    
    function handleShapesScroll() {
        if (!heroSection || allShapes.length === 0) return;
        
        const scrollPosition = window.scrollY;
        const heroTop = heroSection.offsetTop;
        const heroHeight = heroSection.offsetHeight;
        
        // Calculate scroll progress through hero area (0 to 1)
        // Start moving when scroll enters hero area, finish when leaving
        const scrollProgress = Math.max(0, Math.min(1, scrollPosition / (heroTop + heroHeight * 0.8)));
        
        // Use easing function for smoother animation (ease-out cubic)
        const easedProgress = 1 - Math.pow(1 - scrollProgress, 3);
        
        // Movement distance (how far shapes move out)
        const moveDistance = 500;
        
        // Check if we're on mobile viewport
        const isMobile = window.innerWidth <= 768;
        
        allShapes.forEach((shape, index) => {
            // On mobile, orange circles 1-3 are on the right, so treat them as right-side
            // On desktop, they're on the left
            const orangeCirclesOnRight = isMobile && (
                shape.classList.contains('hero-circle-orange-1') ||
                shape.classList.contains('hero-circle-orange-2') ||
                shape.classList.contains('hero-circle-orange-3')
            );
            
            // Check if this is a green bar and apply staggered timing
            const isGreenBar1 = shape.classList.contains('hero-bar-green-1');
            const isGreenBar2 = shape.classList.contains('hero-bar-green-2');
            const isGreenBar3 = shape.classList.contains('hero-bar-green-3');
            
            // Apply timing offset to green bars for staggered animation
            let timingOffset = 0;
            let adjustedProgress = scrollProgress;
            if (isGreenBar1) {
                timingOffset = 0.15; // Bar 1 starts slightly later
                adjustedProgress = Math.max(0, Math.min(1, scrollProgress + timingOffset));
            } else if (isGreenBar2) {
                timingOffset = 0.25; // Bar 2 starts even later
                adjustedProgress = Math.max(0, Math.min(1, scrollProgress + timingOffset));
            } else if (isGreenBar3) {
                timingOffset = -0.15; // Bar 3 starts slightly earlier
                adjustedProgress = Math.max(0, Math.min(1, scrollProgress + timingOffset));
            }
            
            // Re-apply easing to adjusted progress for green bars
            const easedProgressForBar = (isGreenBar1 || isGreenBar2 || isGreenBar3) 
                ? (1 - Math.pow(1 - adjustedProgress, 3)) 
                : easedProgress;
            
            // Left side shapes move left (negative X) - start in position, move out left
            const isLeftSide = !orangeCirclesOnRight && (
                shape.classList.contains('hero-circle-orange-1') ||
                shape.classList.contains('hero-circle-orange-2') ||
                shape.classList.contains('hero-circle-orange-3') ||
                isGreenBar1 ||
                isGreenBar2 ||
                isGreenBar3
            );
            
            // Right side shapes - start off-screen right, move in, then move out right
            const isRightSide = orangeCirclesOnRight ||
                               shape.classList.contains('hero-zigzag-1') ||
                               shape.classList.contains('hero-zigzag-2') ||
                               shape.classList.contains('hero-circle-orange-4') ||
                               shape.classList.contains('hero-circle-orange-5') ||
                               shape.classList.contains('hero-circle-orange-6');
            
            if (isLeftSide) {
                // Left side: start at 0, move left as scroll progresses
                // Use easedProgressForBar for green bars (with staggered timing), easedProgress for others
                const moveX = -easedProgressForBar * moveDistance;
                shape.style.transform = `translateX(${moveX}px)`;
            } else if (isRightSide) {
                // Right side shapes: animate from right
                let moveX;
                if (orangeCirclesOnRight) {
                    // Mobile rings: start at 0 (visible position), move OUT to the right as scroll progresses
                    // When scrolling back up, they move back IN from the right
                    // Movement distance to fully move out of frame to the right
                    const mobileMoveDistance = 400;
                    moveX = easedProgress * mobileMoveDistance; // Positive X moves to the right
                } else {
                    // Desktop right-side shapes: standard movement (DO NOT CHANGE)
                    moveX = easedProgress * moveDistance;
                }
                
                // Preserve rotation for zigzags
                if (shape.classList.contains('hero-zigzag-1') || shape.classList.contains('hero-zigzag-2')) {
                    shape.style.transform = `translateX(${moveX}px) rotate(-10deg)`;
                } else {
                    shape.style.transform = `translateX(${moveX}px)`;
                }
            }
        });
    }
    
    window.addEventListener('scroll', handleShapesScroll, { passive: true });
    handleShapesScroll();
    
    // Scroll animation for project items, gallery elements, images, and view all button
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // More lenient margin to trigger earlier
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Stagger project items (Lausandoval-like editorial reveal)
    const projectItems = document.querySelectorAll('.project-item[data-animate]');
    projectItems.forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${index * 90}ms`);
    });

    // Observe all elements with data-animate attribute
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(item => {
        if (!item.classList.contains('about-intro-shape')) {
            observer.observe(item);
        }
    });
    
    // Also observe project item images to ensure they appear
    const projectImages = document.querySelectorAll('.project-item-image img');
    projectImages.forEach(img => {
        // Add fade-in animation for images
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.6s ease';
        
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        imageObserver.observe(img);
    });
    
    // Animate about section square - moves into view when about section is visible
    const aboutIntroShape = document.querySelector('.about-intro-shape');
    if (aboutIntroShape && aboutSection) {
        const aboutShapeObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // About section is in view - move square into frame
                    aboutIntroShape.classList.add('in-view');
                } else {
                    // About section is out of view - move square out of frame
                    aboutIntroShape.classList.remove('in-view');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px'
        });
        
        aboutShapeObserver.observe(aboutSection);
    }
    
    // Smooth scroll for CTA button
    const ctaButton = document.querySelector('.hero-cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = document.querySelector('#project-gallery');
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
});
