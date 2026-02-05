// This file handles the display and interaction of products on the products page, including fetching product data and rendering product cards.

const productContainer = document.getElementById('product-container');

async function fetchProducts() {
    const response = await fetch('../assets/data/products.json');
    const products = await response.json();
    renderProducts(products);
}

function renderProducts(products) {
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p>Price: $${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        
        productContainer.appendChild(productCard);
    });
}

function addToCart(productId) {
    // Logic to add the product to the cart
    console.log(`Product ${productId} added to cart`);
}

document.addEventListener('DOMContentLoaded', fetchProducts);