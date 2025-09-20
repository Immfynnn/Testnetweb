const openBtn = document.querySelector('.open-btn');
const nav = document.querySelector('nav');
const closeBtn = document.querySelector('.bx-x');

openBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    openBtn.classList.toggle('active');
});

// Close menu when clicking the X button
closeBtn.addEventListener('click', () => {
    nav.classList.remove('active');
    openBtn.classList.remove('active');
});

// Close menu when clicking a nav link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        openBtn.classList.remove('active');
    });
});

// Scroll animation using Intersection Observer
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal, .fade-right, .fade-down, .fade-up, .fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If element is in viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15, // Trigger when at least 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Adjust the trigger point (negative value means trigger before fully visible)
    });
    
    // Observe all elements with animation classes
    reveals.forEach(element => {
        observer.observe(element);
    });
}

// Initialize scroll animations when the page loads
window.addEventListener('load', revealOnScroll);

