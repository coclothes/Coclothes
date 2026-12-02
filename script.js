
/* =================================
   CO.CLOTHES - JAVASCRIPT
================================= */

// NAVBAR
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
    }
}, { passive: true });


// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {
        menuToggle.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // CLOSE MENU AFTER CLICKING LINK
    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menuToggle.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", function (event) {
        if (
            !menuToggle.contains(event.target) &&
            !navMenu.contains(event.target)
        ) {
            menuToggle.classList.remove("active");
            navMenu.classList.remove("active");
        }
    });
}
    
/* SMOOTH NAVIGATION - STABLE */

let scrollFrame = null;

function cancelSmoothScroll() {
    if (scrollFrame !== null) {
        cancelAnimationFrame(scrollFrame);
        scrollFrame = null;
    }
}

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        cancelSmoothScroll();

        const headerOffset = 120;

        const startPosition = window.scrollY;
        const targetPosition = Math.max(
            0,
            target.getBoundingClientRect().top +
            window.scrollY -
            headerOffset
        );

        const distance = targetPosition - startPosition;

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            Math.abs(distance) < 2
        ) {
            window.scrollTo(0, targetPosition);
            return;
        }

        const duration = 2600;
        let startTime = null;
/**
 * @param {number} timestamp
 */
        function animateScroll(timestamp) {
            if (startTime === null) {
                startTime = timestamp;
            }

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const easing = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            window.scrollTo(
                0,
                startPosition + distance * easing
            );

            if (progress < 1) {
                scrollFrame = requestAnimationFrame(animateScroll);
            } else {
                scrollFrame = null;
                window.scrollTo(0, targetPosition);
            }
        }

        scrollFrame = requestAnimationFrame(animateScroll);
    });
});

/* Stop animation when user scrolls manually */
["wheel", "touchstart"].forEach(function(eventName) {
    window.addEventListener(eventName, cancelSmoothScroll, {
        passive: true
    });
});

window.addEventListener("keydown", function(event) {
    const scrollKeys = [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " "
    ];

    if (scrollKeys.includes(event.key)) {
        cancelSmoothScroll();
    }
});

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".about-content, .collection-heading, .product-card, .statement, .contact"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}

// IMAGE ERROR HANDLING
document.querySelectorAll(".product-image img").forEach(function (img) {
    img.addEventListener("error", function () {
        img.style.opacity = "0.3";
        img.alt = "Product image unavailable";
    });
});