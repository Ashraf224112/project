document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu accessibility visibility classes on click trigger
    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    // Close mobile overlay instantly upon clicking any individual section anchor link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    });
});