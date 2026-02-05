// This file manages cart-related functionality, including adding items to the cart, updating quantities, and calculating totals.

let cart = [];

// Function to add item to cart
function addToCart(productId, quantity) {
    const existingProductIndex = cart.findIndex(item => item.id === productId);
    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity += quantity;
    } else {
        cart.push({ id: productId, quantity: quantity });
    }
    updateCartDisplay();
}

// Function to update item quantity in cart
function updateCartItem(productId, quantity) {
    const existingProductIndex = cart.findIndex(item => item.id === productId);
    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity = quantity;
        if (cart[existingProductIndex].quantity <= 0) {
            cart.splice(existingProductIndex, 1);
        }
    }
    updateCartDisplay();
}

// Function to calculate total price
function calculateTotal(products) {
    return cart.reduce((total, cartItem) => {
        const product = products.find(product => product.id === cartItem.id);
        return total + (product.price * cartItem.quantity);
    }, 0);
}

// Function to update cart display
function updateCartDisplay() {
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = '';
    cart.forEach(item => {
        const productElement = document.createElement('div');
        productElement.innerText = `Product ID: ${item.id}, Quantity: ${item.quantity}`;
        cartContainer.appendChild(productElement);
    });
    const totalElement = document.getElementById('cart-total');
    totalElement.innerText = `Total: $${calculateTotal(products).toFixed(2)}`;
}

// Function to clear cart
function clearCart() {
    cart = [];
    updateCartDisplay();
}