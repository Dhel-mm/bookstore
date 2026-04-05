// Get elements
const orderBtn = document.querySelector('.order-btn');
const cartBtn = document.querySelector('.cart-btn');
const checkoutBtn = document.querySelector('.checkout-btn');
const priceElement = document.querySelector('.price');
const paymentMethod = document.getElementById('payment-method');

// Book details
let book = {
    title: "Computer Programming (Alexander Bell)",
    price: 800,
    quantity: 1
};

// Order Now function
orderBtn.addEventListener('click', () => {
    alert(`Thank you for ordering "${book.title}".\nPlease proceed to checkout.`);
});

// Add to Cart function
cartBtn.addEventListener('click', () => {
    alert(`"${book.title}" has been added to your cart.`);
});

// Checkout function
checkoutBtn.addEventListener('click', () => {
    const payment = paymentMethod.value;
    alert(`Checkout Successful!\nBook: "${book.title}"\nQuantity: ${book.quantity}\nTotal: ₱${book.price * book.quantity}\nPayment Method: ${payment}`);
});
// function-btn.js

document.addEventListener('DOMContentLoaded', () => {
    const orderBtn = document.querySelector('.order-btn');

    orderBtn.addEventListener('click', () => {
        // Redirect to the order page
        window.location.href = 'order.html';
    });

    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.addEventListener('click', () => {
        alert('Added to cart!');
    });
});
