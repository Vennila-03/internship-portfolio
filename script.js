
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

    });

}

// =====================================
// CLOSE MOBILE MENU
// =====================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});

// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    sections.forEach(section => {

        section.classList.add("reveal");

        observer.observe(section);

    });

} else {

    sections.forEach(section => {

        section.classList.add("show");

    });

}

// =====================================
// ACTIVE NAVIGATION LINK
// =====================================

const navItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    link.classList.remove("active-link");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {

                        link.classList.add("active-link");

                    }

                });

            }

        });

    }, {
        threshold: 0.45
    });

    document.querySelectorAll("section[id]").forEach(section => {

        sectionObserver.observe(section);

    });

}

// =====================================
// CURRENT YEAR IN FOOTER
// =====================================

const footerText = document.querySelector("footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Vennila D | Personal Portfolio`;

}

// =====================================
// CLOSE MENU WHEN ESCAPE IS PRESSED
// =====================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && navLinks && menuBtn) {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    }

});
