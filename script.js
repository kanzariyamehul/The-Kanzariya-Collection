// Initialize GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize custom cursor
    initCursor();
    
    // Initialize page loader
    initLoader();
    
    // Initialize navbar
    initNavbar();
    
    // Split text for animations
    splitText();
    
    // Initialize animations
    initAnimations();
    
    // Initialize parallax effects
    initParallax();
    
    // Initialize counter animations
    initCounters();
    
    // Setup section reveal animations
    setupSectionReveals();
    
    // Initialize particles
    initParticles();
    
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Load images for collection items
    loadCollectionImages();
    
    // Animate taglines
    animateTaglines();

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a, .hero-content a, .experience-content a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        });
    });

    // Form submission handling
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Here you would normally send this data to a server
            // For now we'll just show an alert
            alert(`Thank you for your inquiry, ${name}! We will contact you shortly at ${email}.`);
            
            // Reset the form
            contactForm.reset();
        });
    }

    // Scroll reveal effect for sections
    const revealSections = () => {
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight * 0.75) {
                section.classList.add('revealed');
            }
        });
    };

    // Add initial styles for scroll reveal
    const style = document.createElement('style');
    style.textContent = `
        section {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 1s ease, transform 1s ease;
        }
        
        section.revealed {
            opacity: 1;
            transform: translateY(0);
        }
        
        #hero {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Call the reveal function on scroll and on page load
    window.addEventListener('scroll', revealSections);
    window.addEventListener('load', revealSections);
});

// Custom cursor
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
        
        gsap.to(cursorFollower, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3
        });
    });
    
    // Change cursor on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .collection-item, .play-button');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.opacity = '0.5';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.opacity = '1';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// Page loader animation
function initLoader() {
    const loaderText = document.querySelector('.loader-text');
    const loaderBar = document.querySelector('.loader-bar');
    const loader = document.querySelector('.loader');
    
    const tl = gsap.timeline();
    
    tl.to(loaderText, {
        opacity: 1,
        duration: 0.5
    })
    .to(loaderBar.querySelector('::before'), {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut'
    }, '-=0.2')
    .to([loader, loaderText, loaderBar], {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            loader.style.display = 'none';
        }
    });
}

// Navbar functionality
function initNavbar() {
    const header = document.querySelector('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    // Scroll event for navbar
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

// Split text into spans for animation
function splitText() {
    const heroTitle = document.querySelector('.hero-content h2');
    const revealTexts = document.querySelectorAll('.reveal-text');
    
    if (heroTitle) {
        let text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        for (let i = 0; i < text.length; i++) {
            if (text[i] === ' ') {
                heroTitle.innerHTML += ' ';
            } else {
                heroTitle.innerHTML += `<span>${text[i]}</span>`;
            }
        }
    }
    
    revealTexts.forEach(text => {
        let content = text.textContent;
        let html = '';
        
        for (let i = 0; i < content.length; i++) {
            if (content[i] === ' ') {
                html += ' ';
            } else {
                html += `<span>${content[i]}</span>`;
            }
        }
        
        text.innerHTML = html;
    });
}

// Initialize all GSAP animations
function initAnimations() {
    // Hero animations
    gsap.timeline({
        defaults: {
            ease: 'power3.out'
        }
    })
    .fromTo('.hero-bg', 
        { scale: 1.2, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 2 }
    )
    .fromTo('.hero-content h2 span', 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.02, duration: 1 }, 
        '-=1.5'
    )
    .fromTo('.tagline.active', 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8 }, 
        '-=1'
    )
    .fromTo('.cta-button', 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8 }, 
        '-=0.6'
    )
    .fromTo('.scroll-indicator', 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.5 }, 
        '-=0.3'
    );
    
    // Button hover effect using GSAP
    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button.querySelector('.btn-ripple'), {
                x: '0%',
                ease: 'expo.out',
                duration: 0.4
            });
        });
        
        button.addEventListener('mouseleave', () => {
            gsap.to(button.querySelector('.btn-ripple'), {
                x: '-100%',
                ease: 'expo.out',
                duration: 0.4
            });
        });
    });
    
    // Collection item hover effects
    document.querySelectorAll('.collection-item').forEach(item => {
        let tilt = gsap.timeline({ paused: true });
        
        tilt.to(item, {
            rotationY: 5,
            rotationX: -5,
            ease: 'power1.out',
            duration: 0.3
        });
        
        item.addEventListener('mouseenter', () => {
            tilt.play();
        });
        
        item.addEventListener('mouseleave', () => {
            tilt.reverse();
        });
        
        item.addEventListener('mousemove', (e) => {
            let rect = item.getBoundingClientRect();
            let x = (e.clientX - rect.left) / rect.width - 0.5;
            let y = (e.clientY - rect.top) / rect.height - 0.5;
            
            gsap.to(item, {
                rotationY: x * 10,
                rotationX: -y * 10,
                ease: 'power1.out',
                duration: 0.3
            });
        });
    });
}

// Initialize parallax effects
function initParallax() {
    // Hero section parallax
    gsap.to('.hero-bg', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: '30%',
        scale: 1.1
    });
    
    // About section parallax
    gsap.to('.about-parallax', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: '30%'
    });
}

// Animate counters
function initCounters() {
    const statsSection = document.querySelector('.stats-container');
    
    ScrollTrigger.create({
        trigger: statsSection,
        start: 'top 80%',
        onEnter: () => {
            document.querySelectorAll('.stat-number').forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                const duration = 2;
                
                gsap.to(stat, {
                    innerText: target,
                    duration: duration,
                    snap: { innerText: 1 },
                    ease: 'power2.out'
                });
            });
        },
        once: true
    });
}

// Animate section reveals on scroll
function setupSectionReveals() {
    // Reveal section headers
    document.querySelectorAll('.section-header h2').forEach(header => {
        gsap.fromTo(header, 
            { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
            {
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                duration: 1.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: header,
                    start: 'top 80%',
                }
            }
        );
    });
    
    // Reveal header lines
    document.querySelectorAll('.header-line').forEach(line => {
        gsap.fromTo(line, 
            { width: 0 },
            {
                width: '80px',
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: line,
                    start: 'top 80%',
                }
            }
        );
    });
    
    // Collection items staggered reveal
    gsap.fromTo('.collection-item', 
        { y: 100, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.collection-grid',
                start: 'top 80%',
            }
        }
    );
    
    // About section reveal
    gsap.fromTo('.about-content', 
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.about-content',
                start: 'top 80%',
            }
        }
    );
    
    // Experience section reveal
    gsap.fromTo('.video-container', 
        { x: -50, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.experience-content',
                start: 'top 80%',
            }
        }
    );
    
    gsap.fromTo('.experience-text', 
        { x: 50, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.experience-content',
                start: 'top 80%',
            }
        }
    );
    
    // Contact section reveal
    gsap.fromTo('.contact-container > *', 
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.contact-container',
                start: 'top 80%',
            }
        }
    );
}

// Initialize particles
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#d4af37"
                },
                shape: {
                    type: "circle",
                },
                opacity: {
                    value: 0.5,
                    random: true,
                },
                size: {
                    value: 3,
                    random: true,
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#d4af37",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Load images for collection items
function loadCollectionImages() {
    document.querySelectorAll('.item-image').forEach(item => {
        const imgUrl = item.dataset.img;
        item.style.backgroundImage = `url('${imgUrl}')`;
    });
}

// Animate taglines - Revised function
function animateTaglines() {
    let taglines = document.querySelectorAll('.tagline');
    let currentIndex = 0;
    
    // Hide all taglines except the first one
    taglines.forEach((tagline, index) => {
        if (index !== 0) {
            tagline.classList.remove('active');
        }
    });
    
    function showNextTagline() {
        // Hide current tagline
        gsap.to(taglines[currentIndex], {
            opacity: 0, 
            y: -20,
            duration: 0.5,
            onComplete: function() {
                taglines[currentIndex].classList.remove('active');
                // Update index
                currentIndex = (currentIndex + 1) % taglines.length;
                // Show next tagline
                taglines[currentIndex].classList.add('active');
                gsap.fromTo(taglines[currentIndex],
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.8 }
                );
            }
        });
    }
    
    // Start cycling after a delay
    setTimeout(() => {
        setInterval(showNextTagline, 3000);
    }, 3000);
} 