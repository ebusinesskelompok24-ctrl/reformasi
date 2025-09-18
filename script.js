// Sample products data
const products = [
    {
        id: 1,
        name: "Crystal Elegance Vase",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        description: "A stunning crystal vase perfect for modern homes."
    },
    {
        id: 2,
        name: "Ceramic Blossom Vase",
        price: 64.99,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
        description: "Handcrafted ceramic vase with delicate patterns."
    },
    {
        id: 3,
        name: "Minimalist Glass Vase",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        description: "Simple and elegant glass vase for any occasion."
    },
    {
        id: 4,
        name: "Rustic Pottery Vase",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
        description: "Earthy pottery vase with natural charm."
    },
    {
        id: 5,
        name: "Geometric Metal Vase",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        description: "Contemporary metal vase with geometric design."
    },
    {
        id: 6,
        name: "Delicate Porcelain Vase",
        price: 119.99,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
        description: "Exquisite porcelain vase for special arrangements."
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const clearCartBtn = document.getElementById('clear-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const paymentModal = document.getElementById('payment-modal');
const closePayment = document.getElementById('close-payment');
const paymentForm = document.getElementById('payment-form');
const backToTopBtn = document.getElementById('back-to-top');

// Initialize the page
function init() {
    displayProducts(products);
    updateCartCount();
    setupEventListeners();
}

// Display products with optional filtering and sorting
function displayProducts(productList) {
    productsGrid.innerHTML = productList.map(product => `
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 animate-fadeIn">
            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
            <div class="p-6">
                <h3 class="text-xl font-semibold mb-2 text-gray-800">${product.name}</h3>
                <p class="text-gray-600 mb-4">${product.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-2xl font-bold text-green-600">$${product.price}</span>
                    <button onclick="addToCart(${product.id})" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition duration-300">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Show cart modal
cartBtn.addEventListener('click', () => {
    displayCart();
    cartModal.classList.remove('hidden');
});

// Close cart modal
closeCart.addEventListener('click', () => {
    cartModal.classList.add('hidden');
});

// Display cart items
function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-gray-500">Your cart is empty.</p>';
        cartTotal.textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="flex justify-between items-center py-2 border-b">
            <div>
                <h4 class="font-semibold">${item.name}</h4>
                <p class="text-sm text-gray-600">$${item.price} x ${item.quantity}</p>
            </div>
            <div class="flex items-center">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="text-gray-500 hover:text-gray-700 px-2">-</button>
                <span class="px-2">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="text-gray-500 hover:text-gray-700 px-2">+</button>
                <button onclick="removeItem(${item.id})" class="text-red-600 hover:text-red-800 px-2 ml-4 font-bold">x</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    } else {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
        }
    }
    saveCart();
    updateCartCount();
    displayCart();
}

// Remove item from cart
function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCart();
}

// Clear cart
clearCartBtn.addEventListener('click', () => {
    cart = [];
    saveCart();
    updateCartCount();
    displayCart();
    showNotification('Cart cleared.');
});

// Checkout button click
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty.');
        return;
    }
    cartModal.classList.add('hidden');
    paymentModal.classList.remove('hidden');
});

// Close payment modal
closePayment.addEventListener('click', () => {
    paymentModal.classList.add('hidden');
});

// Payment form submit
paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simple validation could be enhanced
    alert('Payment successful! Thank you for your purchase.');
    cart = [];
    saveCart();
    updateCartCount();
    displayCart();
    paymentModal.classList.add('hidden');
});

// Search input event
searchInput.addEventListener('input', () => {
    filterAndSortProducts();
});

// Sort select event
sortSelect.addEventListener('change', () => {
    filterAndSortProducts();
});

// Filter and sort products
function filterAndSortProducts() {
    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    if (sortSelect.value === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}

// Mobile menu toggle
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.remove('hidden');
    } else {
        backToTopBtn.classList.add('hidden');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-lg animate-fadeInOut';
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('animate-fadeOut');
        notification.addEventListener('animationend', () => {
            notification.remove();
        });
    }, 3000);
}

// Initialize Stripe
// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
