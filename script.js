
/* =========================================
   TECHNOVA - FUTURISTIC WEBSITE
   Main JavaScript
========================================= */


/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const header = document.getElementById("header");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-link");

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

const yearElement = document.getElementById("year");


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }

    });


    // Close menu after clicking a navigation link

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        const clickedInsideMenu =
            navLinks.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }

        }

    });

}


/* =========================================
   3. STICKY NAVBAR EFFECT
========================================= */

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================================
   4. SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   5. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navItems.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            `#${currentId}`
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },

        {
            root: null,
            rootMargin: "-30% 0px -60% 0px",
            threshold: 0
        }

    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


/* =========================================
   6. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(

    ".section-heading, " +
    ".about-grid, " +
    ".about-stats, " +
    ".service-card, " +
    ".why-content, " +
    ".why-visual, " +
    ".project-card, " +
    ".cta-box, " +
    ".contact-grid"

);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("reveal-visible");
    });

}


/* =========================================
   7. DYNAMIC FOOTER YEAR
========================================= */

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   8. CONTACT FORM VALIDATION
========================================= */

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name");

        const email = document.getElementById("email");

        const subject = document.getElementById("subject");

        const message = document.getElementById("message");


        // Check whether all fields exist

        if (!name || !email || !subject || !message) {
            return;
        }


        const nameValue = name.value.trim();

        const emailValue = email.value.trim();

        const subjectValue = subject.value.trim();

        const messageValue = message.value.trim();


        // Check empty fields

        if (
            !nameValue ||
            !emailValue ||
            !subjectValue ||
            !messageValue
        ) {

            showFormMessage(
                "Please fill in all the fields.",
                "error"
            );

            return;

        }


        // Validate name

        if (nameValue.length < 2) {

            showFormMessage(
                "Please enter a valid name.",
                "error"
            );

            name.focus();

            return;

        }


        // Validate email

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailValue)) {

            showFormMessage(
                "Please enter a valid email address.",
                "error"
            );

            email.focus();

            return;

        }


        // Validate subject

        if (subjectValue.length < 3) {

            showFormMessage(
                "Please enter a meaningful subject.",
                "error"
            );

            subject.focus();

            return;

        }


        // Validate message

        if (messageValue.length < 10) {

            showFormMessage(
                "Your message should contain at least 10 characters.",
                "error"
            );

            message.focus();

            return;

        }


        // Display success message

        showFormMessage(
            "Thank you! Your message has passed validation. Please note that this demo form does not send emails yet.",
            "success"
        );


        // Reset form

        contactForm.reset();

    });

}


/* =========================================
   9. FORM MESSAGE FUNCTION
========================================= */

function showFormMessage(message, type) {

    if (!formMessage) return;

    formMessage.textContent = message;

    formMessage.className = "form-message";

    formMessage.classList.add(type);

}


/* =========================================
   10. RESET NAVIGATION ON RESIZE
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 768 && navLinks && menuToggle) {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        if (icon) {

            icon.classList.add("fa-bars");

            icon.classList.remove("fa-xmark");

        }

    }

});


/* =========================================
   11. PREVENT EMPTY LINK JUMPS
========================================= */

document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

    });

});


/* =========================================
   12. CONSOLE MESSAGE
========================================= */

console.log(
    "%c TECHNOVA ",
    "background: #087cff; color: white; font-size: 20px; font-weight: bold; padding: 8px;"
);

console.log(
    "%c Welcome to the future of digital innovation!",
    "color: #00cfff; font-size: 14px; font-weight: bold;"
);
