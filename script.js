
// Smooth entrance animation

const heroContent = document.querySelector('.hero-content');
const heroImage = document.querySelector('.hero-image');

window.addEventListener('DOMContentLoaded', () => {
    heroContent.style.opacity = '0';
    heroImage.style.opacity = '0';

    setTimeout(() => {
        heroContent.style.transition = 'all 1s ease';
        heroContent.style.opacity = '1';
    }, 200);

    setTimeout(() => {
        heroImage.style.transition = 'all 1.2s ease';
        heroImage.style.opacity = '1';
    }, 500);
});

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});