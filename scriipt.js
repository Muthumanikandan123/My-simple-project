document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Mobile Menu Toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("show");
        });
    }

    // Close menu after clicking link (mobile)
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {

            // Active link highlight
            navLinks.forEach(function (nav) {
                nav.classList.remove("active");
            });
            this.classList.add("active");

            // Close mobile menu
            navMenu.classList.remove("show");
        });
    });

    // Optional: Close menu when clicking outside
    document.addEventListener("click", function (event) {
        if (!event.target.closest(".header")) {
            navMenu.classList.remove("show");
        }
    });

});