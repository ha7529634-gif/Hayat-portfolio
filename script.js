// Mobile Navbar Toggle Functionality
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark'); // Icon menu se cross me switch hoga
    navbar.classList.toggle('active');
};

// Scroll Sections Active Links Control
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky Navbar implementation
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Jab links par click karein to navbar slide back ho jaye (mobile layout)
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};