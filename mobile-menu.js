// Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create mobile menu toggle button
    const headerContent = document.querySelector('.header-content');
    const nav = document.querySelector('nav');
    
    // Create the hamburger menu button
    const menuToggle = document.createElement('div');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    // Insert the toggle button before the nav
    headerContent.insertBefore(menuToggle, nav);
    
    // Toggle mobile menu
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Animate hamburger to X
        if (nav.classList.contains('active')) {
            menuToggle.style.transform = 'rotate(45deg)';
        } else {
            menuToggle.style.transform = 'rotate(0deg)';
        }
    });
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.style.transform = 'rotate(0deg)';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!headerContent.contains(event.target)) {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.style.transform = 'rotate(0deg)';
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 480) {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.style.transform = 'rotate(0deg)';
        }
    });
});