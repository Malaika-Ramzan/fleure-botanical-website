
/* =====================================
   FLEURÉ - JAVASCRIPT
===================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");

const navigation = document.querySelector(".navigation");


if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "×" : "☰";

    });


    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}



/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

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


    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}



/* COLLECTION FILTERS */

const filterButtons = document.querySelectorAll(".filter");

const collectionCards = document.querySelectorAll(".collection-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;


        // Active button

        filterButtons.forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");


        // Filter cards

        collectionCards.forEach(card => {

            const category = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                category === selectedCategory;

            card.classList.toggle(
                "is-hidden",
                !shouldShow
            );

        });

    });

});



/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


if (contactForm && formMessage) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();


        if (!contactForm.reportValidity()) {

            return;

        }


        const name = contactForm.elements.name.value.trim();


        formMessage.textContent =
            `Thank you, ${name}! Your note is ready. Please connect a form service to receive real enquiries.`;


        contactForm.reset();

    });

}



/* AUTOMATIC FOOTER YEAR */

const yearElements = document.querySelectorAll(".year");


yearElements.forEach(element => {

    element.textContent = new Date().getFullYear();

});



/* WEBSITE LOADED */

console.log(
    "%c FLEURÉ STUDIO ",
    "background:#34443b;color:white;padding:12px;font-size:16px;"
);

console.log("Welcome to the Art of Bloom!");
