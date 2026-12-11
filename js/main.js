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