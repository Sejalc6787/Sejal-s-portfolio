// 1. Initialize Lenis (Smooth Scroll)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

// Link Lenis with GSAP ScrollTrigger
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Custom Magnetic Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (cursorDot && cursorRing) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    // Listen to mouse move
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Dot follows instantly
        gsap.to(cursorDot, {
            x: mouseX,
            y: mouseY,
            duration: 0.1,
            ease: "power2.out"
        });
    });

    // Ring follows with slight delay
    gsap.ticker.add(() => {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        gsap.set(cursorRing, { x: ringX, y: ringY });
    });

    // Hover states for links & buttons
    const hoverElements = document.querySelectorAll('a, .nav-link, .magnetic-btn, .hover-box, .bento-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hovered');
            cursorRing.classList.add('hovered');
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hovered');
            cursorRing.classList.remove('hovered');
        });
    });

    // Magnetic Button Effect
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.4,
                y: y * 0.4,
                duration: 0.5,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
}

// 3. Preloader Animation
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    
    tl.to('.loading-text', {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: "power2.inOut"
    })
    .to('.preloader', {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut"
    }, "-=0.2")
    .from('.hero-stagger', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
    }, "-=0.5")
    .from('.photo-wrapper', {
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
    }, "-=1")
    .from('.stat-panel', {
        x: (i) => i === 0 ? 50 : -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    }, "-=1");
});

// 4. GSAP Scroll Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Image Parallax
gsap.to('.parallax-img', {
    yPercent: 15,
    ease: "none",
    scrollTrigger: {
        trigger: "#about",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Stat Panels Parallax
gsap.utils.toArray('.stat-panel').forEach(panel => {
    const speed = panel.getAttribute('data-speed');
    gsap.to(panel, {
        y: () => -50 * speed,
        ease: "none",
        scrollTrigger: {
            trigger: "#about",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });
});

// Section Headers Reveal
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: header,
            start: "top 85%",
        }
    });
});

// Experience Hover Boxes Fade In
gsap.utils.toArray('.hover-box').forEach(box => {
    gsap.from(box, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
            trigger: box,
            start: "top 85%"
        }
    });
});

// Bento Items Stagger
const bentoItems = gsap.utils.toArray('.bento-item');
if (bentoItems.length > 0) {
    ScrollTrigger.batch(bentoItems, {
        start: "top 85%",
        onEnter: batch => gsap.from(batch, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            overwrite: true
        })
    });
}

// Footer Animation
gsap.from('.footer-text', {
    opacity: 0,
    scale: 0.95,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
        trigger: "#contact",
        start: "top 70%"
    }
});

gsap.from('.footer-links a', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    stagger: 0.1,
    ease: "power2.out",
    scrollTrigger: {
        trigger: ".footer-links",
        start: "top 90%"
    }
});
