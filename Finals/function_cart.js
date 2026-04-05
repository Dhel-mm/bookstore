// Select elements
const checkoutBtn = document.querySelector('.checkout-btn');
const cartItems = document.querySelectorAll('.cart-item');
const totalEl = document.querySelector('.total strong');
const paymentSelect = document.getElementById('payment-method');

// Function to update total
function updateTotal() {
    let total = 0;
    cartItems.forEach(item => {
        const checkbox = item.querySelector('.select-item');
        if (checkbox.checked) {
            const price = parseFloat(item.dataset.price);
            const quantity = parseInt(item.querySelector('.quantity').value);
            total += price * quantity;
        }
    });
    totalEl.textContent = `₱${total.toLocaleString()}`;
}

// Function to remove item
cartItems.forEach(item => {
    const removeBtn = item.querySelector('.remove-btn');
    const quantityInput = item.querySelector('.quantity');
    const checkbox = item.querySelector('.select-item');

    // Remove item
    removeBtn.addEventListener('click', () => {
        item.remove();
        updateTotal();
    });

    // Update total when quantity changes
    quantityInput.addEventListener('input', () => {
        if (quantityInput.value < 1) quantityInput.value = 1;
        updateTotal();
    });

    // Update total when checkbox changes
    checkbox.addEventListener('change', updateTotal);
});

// Checkout function
checkoutBtn.addEventListener('click', () => {
    let selectedItems = [];
    cartItems.forEach(item => {
        const checkbox = item.querySelector('.select-item');
        if (checkbox.checked) {
            const title = item.querySelector('.item-text p:first-child').textContent;
            const quantity = parseInt(item.querySelector('.quantity').value);
            const price = parseFloat(item.dataset.price);
            selectedItems.push({ title, quantity, subtotal: price * quantity });
        }
    });

    if (selectedItems.length === 0) {
        alert('Please select at least one item to checkout.');
        return;
    }

    const paymentMethod = paymentSelect.value;
    let summary = `Payment Method: ${paymentMethod}\n\nOrder Summary:\n`;
    let total = 0;

    selectedItems.forEach(item => {
        summary += `${item.title} x${item.quantity} = ₱${item.subtotal.toLocaleString()}\n`;
        total += item.subtotal;
    });

    summary += `\nTotal: ₱${total.toLocaleString()}`;
    alert(summary);
});
