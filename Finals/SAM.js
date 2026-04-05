
const windowSize = 5; // visible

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
    if (currentStart1 + windowSize < cards.length) {// Check if there are more cards to the right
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
    if (currentStart2 + windowSize < cards.length) {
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
    if (currentStart3 + windowSize < cards.length) {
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
showWindow1();
showWindow2();
showWindow3();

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
// Get elements
// const orderBtn = document.querySelector('.order-btn');
// 
// const cartBtn = document.querySelector('.cart-btn');
// const checkoutBtn = document.querySelector('.checkout-btn');
// const priceElement = document.querySelector('.price');
// const paymentMethod = document.getElementById('payment-method');

// // Book details
// let book = {
//     title: "Computer Programming (Alexander Bell)",
//     price: 800,
//     quantity: 1
// };

// // Order Now function
// orderBtn.addEventListener('click', () => {
//     alert(`Thank you for ordering "${book.title}".\nPlease proceed to checkout.`);
// });

// // Add to Cart function
// cartBtn.addEventListener('click', () => {
//     alert(`"${book.title}" has been added to your cart.`);
// });

// // Checkout function
// checkoutBtn.addEventListener('click', () => {
//     const payment = paymentMethod.value;
//     alert(`Checkout Successful!\nBook: "${book.title}"\nQuantity: ${book.quantity}\nTotal: ₱${book.price * book.quantity}\nPayment Method: ${payment}`);
// });
// if (window.innerWidth <= 815) {
//     document.querySelectorAll('.product-card').forEach(card => {
//         card.style.display = 'block';
//     });
// }

