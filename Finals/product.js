let windowSize = getWindowSize();

function getWindowSize() {
    if (window.innerWidth <= 400) return 2; // mobile
    if (window.innerWidth <= 815) return 3; // tablet
    return 5; // desktop
}

// MANGA
let currentStart1 = 0; 
function showWindow1() {
    const cards = document.querySelectorAll("#slider-container-1 .slider-card-1");
    cards.forEach(card => card.style.display = "none"); // Hide all cards first
    for (let i = currentStart1; i < currentStart1 + windowSize; i++) { // Display the current window of cards
        if (cards[i]) cards[i].style.display = "block";
    }
}
function nextProduct1() {
    const cards = document.querySelectorAll("#slider-container-1 .slider-card-1");
if (currentStart1 < cards.length - windowSize) {
    currentStart1++;
    showWindow1();
}
}
function prevProduct1() {
    if (currentStart1 > 0) { // Check if there are more cards to the left
        currentStart1--;
        showWindow1();
    }
}

// EDUCATIONAL
let currentStart2 = 0; 
function showWindow2() {
    const cards = document.querySelectorAll("#slider-container-2 .slider-card-2");
    cards.forEach(card => card.style.display = "none");
    for (let i = currentStart2; i < currentStart2 + windowSize; i++) {
        if (cards[i]) cards[i].style.display = "block";
    }
}
function nextProduct2() {
    const cards = document.querySelectorAll("#slider-container-2 .slider-card-2");
if (currentStart2 < cards.length - windowSize) {
    currentStart2++;
    showWindow2();
}
}
function prevProduct2() {
    
    if (currentStart2 > 0) {
        currentStart2--;
        showWindow2();
    }
}

// FICTION
let currentStart3 = 0; 
function showWindow3() {
    const cards = document.querySelectorAll("#slider-container-3 .slider-card-3");
    cards.forEach(card => card.style.display = "none");
    for (let i = currentStart3; i < currentStart3 + windowSize; i++) {
        if (cards[i]) cards[i].style.display = "block";
    }
}
function nextProduct3() {
    const cards = document.querySelectorAll("#slider-container-3 .slider-card-3");
if (currentStart3 < cards.length - windowSize) {
    currentStart3++;
    showWindow3();
}
}
function prevProduct3() {
    if (currentStart3 > 0) {
        currentStart3--;
        showWindow3();
    }
}

// Initialize the display for both product containers
window.addEventListener("resize", () => {
    windowSize = getWindowSize();

    // reset sliders so no bug happens
    currentStart1 = 0;
    currentStart2 = 0;
    currentStart3 = 0;

    showWindow1();
    showWindow2();
    showWindow3();
});
const addToCartBtns = document.querySelectorAll('.add-to-cart');
const orderBtns = document.querySelectorAll('.Order');

// ADD TO CART
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert("Item has been added to your cart");
    });
});

// ORDER
orderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert("Thank you for ordering. Please proceed to checkout");
    });
});