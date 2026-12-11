// Scroll reveal animation
const revealElements = document.querySelectorAll(
    '.about-content, .skill-category, .project-card, .contact-card'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add('active');

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
});


// Electric character-by-character intro

const electricElements = document.querySelectorAll(".electric-text");
const exploreButton = document.querySelector(".hero-cta");

let currentDelay = 0;

electricElements.forEach((element) => {

    const text = element.textContent;
    element.textContent = "";

    [...text].forEach((char) => {

        const span = document.createElement("span");
        span.classList.add("char");

        span.textContent = char === " " ? "\u00A0" : char;

        span.style.animationDelay = `${currentDelay}s`;

        // Create SVG lightning
        if (char !== " ") {

            const spark = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "svg"
            );

            spark.setAttribute("viewBox", "0 0 48 48");
            spark.setAttribute("class", "spark");
            spark.setAttribute("aria-hidden", "true");

            // Different direction for each spark
            const angle = Math.random() * 360;

            spark.style.setProperty("--angle", `${angle}deg`);
            spark.style.setProperty(
                "--spark-delay",
                `${currentDelay}s`
            );

            const paths = [
            {
                d: "M25 24 L19 16 L24 12 L16 4",
                className: "main-bolt"
            },
            {
                d: "M19 16 L11 13 L8 7",
                className: "branch"
            }
            ];

            paths.forEach((item) => {

                const path = document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "path"
                );

                path.setAttribute("d", item.d);
                path.setAttribute("class", item.className);

                spark.appendChild(path);
            });

            span.appendChild(spark);
        }

        element.appendChild(span);

        currentDelay += 0.035;
    });

    currentDelay += 0.15;
});

// Reveal button after all text and electric flashes finish
setTimeout(() => {
    exploreButton.classList.add("show");
}, currentDelay * 1000);
