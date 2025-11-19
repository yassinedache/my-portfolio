// ==================== //
// Custom Cursor Effect
// ==================== //

const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;

// Update mouse position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Animate cursor
function animateCursor() {
    // Smooth cursor movement
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Add hover effect for interactive elements
const hoverElements = document.querySelectorAll('a, button, .btn, .filter-btn, .project-card, .certificate-card, .skill-item');

hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
    });
    
    element.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
    });
});

// ==================== //
// Loading Screen
// ==================== //

window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.loading-screen').classList.add('hide');
    }, 1500);
});

// ==================== //
// Navigation
// ==================== //

const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('.section, .hero-section');

function updateActiveNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ==================== //
// Theme Toggle
// ==================== //

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    if (body.classList.contains('light-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'dark');
    }
});

// ==================== //
// Back to Top Button
// ==================== //

const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== //
// Smooth Scroll
// ==================== //

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== //
// Filter Functionality
// ==================== //

// Certificates Filter
const certFilterBtns = document.querySelectorAll('.certificates-section .filter-btn');
const certificateCards = document.querySelectorAll('.certificate-card');

certFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        certFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        certificateCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hide');
                setTimeout(() => {
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                }, 100);
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// Projects Filter
const projectFilterBtns = document.querySelectorAll('.projects-section .filter-btn');
const projectCards = document.querySelectorAll('.project-card');

projectFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        projectFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hide');
                setTimeout(() => {
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                }, 100);
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// ==================== //
// Scroll Reveal Animation
// ==================== //

// Add index to each group for staggered animation
document.querySelectorAll('.certificates-grid .certificate-card').forEach((el, index) => {
    el.style.setProperty('--item-index', index);
});

document.querySelectorAll('.projects-grid .project-card').forEach((el, index) => {
    el.style.setProperty('--item-index', index);
});

document.querySelectorAll('.skills-container .skill-category').forEach((el, index) => {
    el.style.setProperty('--item-index', index);
});

document.querySelectorAll('.interests-grid .interest-item').forEach((el, index) => {
    el.style.setProperty('--item-index', index);
});

document.querySelectorAll('.timeline .timeline-item').forEach((el, index) => {
    el.style.setProperty('--item-index', index);
});

const revealElements = document.querySelectorAll('.certificate-card, .skill-category, .project-card, .timeline-item, .interest-item, .section-header, .about-visual, .contact-info, .contact-form');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Initial check

// ==================== //
// Contact Form Handling
// ==================== //

const contactForm = document.getElementById('contactForm');
const formMessage = document.querySelector('.form-message');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Clear previous messages
    formMessage.textContent = '';
    formMessage.classList.remove('success', 'error');
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    let isValid = true;
    
    // Name validation
    const nameGroup = document.getElementById('name').closest('.form-group');
    const nameError = nameGroup.querySelector('.form-error');
    if (name.length < 2) {
        nameError.textContent = 'Please enter a valid name';
        nameGroup.classList.add('error');
        isValid = false;
    } else {
        nameGroup.classList.remove('error');
    }
    
    // Email validation
    const emailGroup = document.getElementById('email').closest('.form-group');
    const emailError = emailGroup.querySelector('.form-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        emailGroup.classList.add('error');
        isValid = false;
    } else {
        emailGroup.classList.remove('error');
    }
    
    // Message validation
    const messageGroup = document.getElementById('message').closest('.form-group');
    const messageError = messageGroup.querySelector('.form-error');
    if (message.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        messageGroup.classList.add('error');
        isValid = false;
    } else {
        messageGroup.classList.remove('error');
    }
    
    if (!isValid) {
        return;
    }
    
    // Show loading state
    const submitBtn = contactForm.querySelector('.btn-submit');
    submitBtn.classList.add('loading');
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        
        // Show success message
        formMessage.textContent = 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!';
        formMessage.classList.add('success');
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.classList.remove('success');
        }, 5000);
    }, 2000);
    
    // In a real application, you would send the data to a server:
    /*
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        });
        
        if (response.ok) {
            formMessage.textContent = 'Thank you! Your message has been sent successfully.';
            formMessage.classList.add('success');
            contactForm.reset();
        } else {
            throw new Error('Failed to send message');
        }
    } catch (error) {
        formMessage.textContent = 'Oops! Something went wrong. Please try again later.';
        formMessage.classList.add('error');
    } finally {
        submitBtn.classList.remove('loading');
    }
    */
});

// Real-time validation feedback
const formInputs = contactForm.querySelectorAll('input, textarea');

formInputs.forEach(input => {
    input.addEventListener('input', () => {
        const formGroup = input.closest('.form-group');
        formGroup.classList.remove('error');
    });
    
    input.addEventListener('focus', () => {
        input.style.transform = 'scale(1.01)';
    });
    
    input.addEventListener('blur', () => {
        input.style.transform = 'scale(1)';
    });
});

// ==================== //
// Typing Effect for Hero
// ==================== //

const typingText = document.querySelector('.typing-text');
const titles = [
    'Software Engineer',
    'Full Stack Developer',
    'UI/UX Designer'
];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;
let erasingDelay = 50;
let newTextDelay = 2000;

// Create a hidden span to measure text width
const measureSpan = document.createElement('span');
measureSpan.style.visibility = 'hidden';
measureSpan.style.position = 'absolute';
measureSpan.style.whiteSpace = 'nowrap';
measureSpan.style.font = window.getComputedStyle(typingText).font;
document.body.appendChild(measureSpan);

function typeTitle() {
    const currentTitle = titles[titleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = erasingDelay;
    } else {
        typingText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 100;
    }
    
    // Update cursor position based on text width
    measureSpan.textContent = typingText.textContent;
    const textWidth = measureSpan.offsetWidth;
    typingText.style.setProperty('--cursor-position', `${textWidth}px`);
    
    if (!isDeleting && charIndex === currentTitle.length) {
        // Pause at end of word
        typingDelay = newTextDelay;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        typingDelay = 500;
    }
    
    setTimeout(typeTitle, typingDelay);
}

// Start typing effect after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        typingText.textContent = '';
        typeTitle();
    }, 1500);
});

// ==================== //
// Parallax Effect for Floating Shapes
// ==================== //

const shapes = document.querySelectorAll('.shape');

window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 50;
        const y = (mouseY - 0.5) * speed * 50;
        
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ==================== //
// Project Card 3D Tilt Effect
// ==================== //

const cards = document.querySelectorAll('.certificate-card, .project-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==================== //
// Intersection Observer for Animations
// ==================== //

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal', 'active');
        }
    });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.certificate-card, .skill-category, .project-card, .timeline-item, .about-text, .contact-intro').forEach(el => {
    observer.observe(el);
});

// ==================== //
// Staggered Animation for Skills
// ==================== //

const skillItems = document.querySelectorAll('.skill-item');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.skill-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.animation = `fadeInUp 0.5s ease-out forwards`;
                }, index * 50);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skills-list').forEach(list => {
    skillObserver.observe(list);
});

// ==================== //
// Timeline Animation
// ==================== //

const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateX(-50px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease-out';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, 100);
            
            timelineObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

timelineItems.forEach((item, index) => {
    setTimeout(() => {
        timelineObserver.observe(item);
    }, index * 100);
});

// ==================== //
// Performance Optimization
// ==================== //

// Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(() => {
    updateActiveNavLink();
    revealOnScroll();
}, 10));

// ==================== //
// Easter Egg - Konami Code
// ==================== //

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ==================== //
// Certificate Modal
// ==================== //

const certModal = document.getElementById('certModal');
const certModalClose = document.getElementById('certModalClose');
const certModalImage = document.getElementById('certModalImage');
const certModalTitle = document.getElementById('certModalTitle');
const certModalIssuer = document.getElementById('certModalIssuer');
const certModalDate = document.getElementById('certModalDate');
const certModalOverlay = document.querySelector('.cert-modal-overlay');
const certModalPrev = document.getElementById('certModalPrev');
const certModalNext = document.getElementById('certModalNext');
const certCurrentIndex = document.getElementById('certCurrentIndex');
const certTotalCount = document.getElementById('certTotalCount');

let currentCertIndex = 0;
let visibleCertCards = [];

// Get visible certificates based on current filter
function getVisibleCertificates() {
    return Array.from(certificateCards).filter(card => !card.classList.contains('hide'));
}

// Update modal content
function updateCertModal(index) {
    visibleCertCards = getVisibleCertificates();
    const card = visibleCertCards[index];
    
    if (!card) return;
    
    const imageUrl = card.getAttribute('data-cert-image');
    const title = card.querySelector('.cert-title').textContent;
    const issuer = card.querySelector('.cert-issuer').textContent;
    const date = card.querySelector('.cert-date').textContent;
    
    certModalImage.style.opacity = '0';
    certModalImage.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        certModalImage.src = imageUrl;
        certModalTitle.textContent = title;
        certModalIssuer.textContent = issuer;
        certModalDate.textContent = date;
        certCurrentIndex.textContent = index + 1;
        certTotalCount.textContent = visibleCertCards.length;
        
        certModalImage.style.transition = 'all 0.3s ease';
        certModalImage.style.opacity = '1';
        certModalImage.style.transform = 'scale(1)';
    }, 150);
    
    currentCertIndex = index;
}

// Open certificate modal
certificateCards.forEach(card => {
    card.addEventListener('click', () => {
        visibleCertCards = getVisibleCertificates();
        currentCertIndex = visibleCertCards.indexOf(card);
        
        updateCertModal(currentCertIndex);
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Navigate to previous certificate
certModalPrev.addEventListener('click', () => {
    visibleCertCards = getVisibleCertificates();
    currentCertIndex = (currentCertIndex - 1 + visibleCertCards.length) % visibleCertCards.length;
    updateCertModal(currentCertIndex);
});

// Navigate to next certificate
certModalNext.addEventListener('click', () => {
    visibleCertCards = getVisibleCertificates();
    currentCertIndex = (currentCertIndex + 1) % visibleCertCards.length;
    updateCertModal(currentCertIndex);
});

// Close certificate modal
function closeCertModal() {
    certModal.classList.remove('active');
    document.body.style.overflow = '';
}

certModalClose.addEventListener('click', closeCertModal);
certModalOverlay.addEventListener('click', closeCertModal);

// Close modal on escape key, navigate with arrow keys
document.addEventListener('keydown', (e) => {
    if (certModal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeCertModal();
        } else if (e.key === 'ArrowLeft') {
            certModalPrev.click();
        } else if (e.key === 'ArrowRight') {
            certModalNext.click();
        }
    }
});

// ==================== //
// Console Message
// ==================== //

console.log('%c👋 Hello there!', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cLooking for something? Feel free to reach out!', 'font-size: 14px; color: #764ba2;');
console.log('%c💼 Portfolio by Yassine Abderrezak Dache', 'font-size: 12px; color: #4facfe;');

// ==================== //
// Accessibility Enhancements
// ==================== //

// Skip to main content
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.shiftKey) {
        const firstFocusable = document.querySelector('a, button, input, textarea, select');
        if (document.activeElement === document.body) {
            e.preventDefault();
            firstFocusable?.focus();
        }
    }
});

// Focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-nav *:focus {
        outline: 3px solid var(--accent-purple);
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// ==================== //
// Service Worker Registration (Optional)
// ==================== //

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}

console.log('🚀 Portfolio loaded successfully!');
