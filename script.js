// Intersection Observer for fade-in animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in', 'visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '-50px'
});

document.addEventListener('DOMContentLoaded', function() {
    // Observe all sections and cards for fade-in
    document.querySelectorAll('section, .strength-card, .vision-card, .timeline-item').forEach(el => {
        observer.observe(el);
    });
});

// Smooth scrolling for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        const navHeight = document.querySelector('nav').offsetHeight;
        
        window.scrollTo({
            top: targetSection.offsetTop - navHeight + 1,
            behavior: 'smooth'
        });
    });
});

// Shrink navigation on scroll
let lastScrollPosition = 0;
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScrollPosition && currentScroll > 100) {
        nav.style.height = `var(--nav-scroll-height)`;
        nav.style.transform = 'translateY(-100%)';
    } else {
        nav.style.height = `var(--nav-height)`;
        nav.style.transform = 'translateY(0)';
    }
    
    if (currentScroll === 0) {
        nav.style.height = `var(--nav-height)`;
    }
    
    lastScrollPosition = currentScroll;
});

// Active section highlighting
const observerOptions = {
    root: null,
    threshold: 0.2,
    rootMargin: '-100px 0px -100px 0px'
};

const navigationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const id = entry.target.getAttribute('id');
        const navLink = document.querySelector(`nav a[href="#${id}"]`);
        
        if (entry.isIntersecting) {
            document.querySelectorAll('nav a').forEach(link => {
                link.style.color = 'var(--light-slate)';
            });
            if (navLink) {
                navLink.style.color = 'var(--green)';
            }
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    navigationObserver.observe(section);
});