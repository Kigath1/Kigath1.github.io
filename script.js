// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Contact form: opens the visitor's email app with the message pre-filled
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const status = document.getElementById('formStatus');
    const show = (msg, type) => { status.textContent = msg; status.className = 'form-status ' + type; };

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const fd = new FormData(contactForm);
        const [name, email, subject, message] = ['name', 'email', 'subject', 'message'].map(k => (fd.get(k) || '').trim());

        if (!name || !email || !subject || !message) return show('Please fill in all fields.', 'error');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return show('Please enter a valid email address.', 'error');

        const body = message + '\n\n- ' + name + ' (' + email + ')';
        window.location.href = 'mailto:dennismuroki712@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        show('Opening your email app. If nothing opens, email me at dennismuroki712@gmail.com.', 'success');
        contactForm.reset();
    });
}

// Image Loading Solution
document.addEventListener('DOMContentLoaded', function() {
    const profileImg = document.querySelector('.profile-img');
    
    // Ensure image container maintains space
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.minHeight = '300px';
        heroImage.style.backgroundColor = '#f0f4f8';
    }

    // Fallback image source
    if (profileImg) {
        profileImg.onerror = function() {
            this.src = 'https://placehold.co/300x300/2563eb/ffffff?text=DK';
            this.alt = 'Dennis Kigathi Placeholder';
        };

        // Force load the image
        if (profileImg.complete) {
            profileImg.style.opacity = '1';
        } else {
            profileImg.style.opacity = '0';
            profileImg.style.transition = 'opacity 0.5s ease';
            profileImg.onload = function() {
                this.style.opacity = '1';
            };
        }
    }
});

// Typing effect for hero subtitle
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        typeWriter(heroSubtitle, originalText, 50);
    }
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    }
});

// Skills animation on scroll
const skillTags = document.querySelectorAll('.skill-tag');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = Math.random() * 0.5 + 's';
            entry.target.classList.add('skill-animate');
        }
    });
}, { threshold: 0.5 });

skillTags.forEach(tag => {
    skillObserver.observe(tag);
});

// Add CSS for skill animation
const style = document.createElement('style');
style.textContent = `
    .skill-animate {
        animation: skillPop 0.6s ease-out forwards;
    }
    
    @keyframes skillPop {
        0% {
            transform: scale(0.8);
            opacity: 0;
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
    
    .nav-link.active {
        color: #2563eb;
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #2563eb, #7c3aed);
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrolled + '%';
});

console.log('Portfolio website loaded successfully! 🚀');

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
