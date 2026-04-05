const wrapper = document.querySelector(".slider-wrapper");
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const dotsContainer = document.querySelector(".slider-dots");

let index = 0;
let total = slides.length;
const dots = document.querySelectorAll(".dot");

// Update slider position
function updateSlider() {
    wrapper.style.transform = `translateX(${-index * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

// Auto slide
function autoSlide() {
    index = (index + 1) % total;
    updateSlider();
}

let interval = setInterval(autoSlide, 4000); // 4 seconds

// Next button
nextBtn.addEventListener("click", () => {
    index = (index + 1) % total;
    updateSlider();
    resetTimer();
});

// Previous button
prevBtn.addEventListener("click", () => {
    index = (index - 1 + total) % total;
    updateSlider();
    resetTimer();
});

// Click dots
dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        index = i;
        updateSlider();
        resetTimer();
    });
});

// Reset autoplay timer on user action
function resetTimer() {
    clearInterval(interval);
    interval = setInterval(autoSlide, 5000);
}
