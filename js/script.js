/* ==========================================
   Mariel Bayon — Portfolio
   Vanilla JavaScript: mobile nav, active link
   tracking, scroll reveal, footer year
   ========================================== */

(function () {
    "use strict";

    /* ---------- Mobile navigation ---------- */
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav__link");

    function toggleMenu() {
        const isOpen = navMenu.classList.toggle("open");
        navToggle.classList.toggle("open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
    }

    function closeMenu() {
        navMenu.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", toggleMenu);

    navLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
        const nav = document.querySelector(".nav");
        if (navMenu.classList.contains("open") && !nav.contains(event.target)) {
            closeMenu();
        }
    });

    /* ---------- Contact form (client-side demo) ---------- */
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            formStatus.textContent =
                "Thank you! This is a demo form — connect a backend or email service to send real messages.";
            contactForm.reset();
        });
    }

    /* ---------- Footer year ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ---------- Scroll reveal animation ---------- */
    const revealEls = document.querySelectorAll(
        ".about__content, .skill-card, .project-card, .education__card, .goal-card, .contact__content"
    );

    revealEls.forEach(function (el) {
        el.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        revealEls.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback: show everything if IntersectionObserver is unavailable
        revealEls.forEach(function (el) {
            el.classList.add("visible");
        });
    }
})();
