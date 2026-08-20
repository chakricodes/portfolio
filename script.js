const body = document.body;

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const scrollTopButton = document.getElementById("scrollTop");

const navItems = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("section[id]");


/* =================================
   THEME
================================= */

function setTheme(theme) {

    if (theme === "dark") {

        body.classList.add("dark-theme");

        themeIcon.className = "fa-solid fa-sun";

    } else {

        body.classList.remove("dark-theme");

        themeIcon.className = "fa-solid fa-moon";

    }

}


const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {

    setTheme(savedTheme);

} else {

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    setTheme(prefersDark ? "dark" : "light");

}


themeToggle.addEventListener("click", () => {

    const isDark = body.classList.contains("dark-theme");

    const newTheme = isDark ? "light" : "dark";

    setTheme(newTheme);

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

});


/* =================================
   MOBILE MENU
================================= */

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    menuToggle.classList.toggle("active");

});


navItems.forEach((item) => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.classList.remove("active");

    });

});


/* =================================
   ACTIVE NAVIGATION
================================= */

function updateActiveNav() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection = section.id;

        }

    });


    navItems.forEach((item) => {

        item.classList.remove("active");

        if (
            item.getAttribute("href") ===
            `#${currentSection}`
        ) {

            item.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


/* =================================
   SCROLL TO TOP
================================= */

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopButton.classList.add("show");

    } else {

        scrollTopButton.classList.remove("show");

    }

});


scrollTopButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =================================
   CURRENT YEAR
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =================================
   SIMPLE SCROLL REVEAL
================================= */

const revealElements = document.querySelectorAll(
    ".card, .section-heading"
);


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },
    {
        threshold: 0.08
    }
);


revealElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});