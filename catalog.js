// ===== Product Data =====
const products = [
    { id: 1, name: 'Fresh Apples', category: 'Fruit', price: 3.99, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop' },
    { id: 2, name: 'Ripe Bananas', category: 'Fruit', price: 2.49, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop' },
    { id: 3, name: 'Juicy Oranges', category: 'Fruit', price: 4.99, image: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?w=400&h=300&fit=crop' },
    { id: 4, name: 'Sweet Strawberries', category: 'Fruit', price: 5.99, image: 'https://images.unsplash.com/photo-1544944011-0b5232ae21d6?w=400&h=300&fit=crop' },
    { id: 5, name: 'Red Tomatoes', category: 'Vegetable', price: 3.49, image: 'https://images.unsplash.com/photo-1546470427-e26264be0cc6?w=400&h=300&fit=crop' },
    { id: 6, name: 'Carrots', category: 'Vegetable', price: 2.99, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop' },
    { id: 7, name: 'Fresh Lettuce', category: 'Vegetable', price: 1.99, image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400&h=300&fit=crop' },
    { id: 8, name: 'Potatoes', category: 'Vegetable', price: 3.99, image: 'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=400&h=300&fit=crop' },
    { id: 9, name: 'Onions', category: 'Vegetable', price: 2.79, image: 'https://images.unsplash.com/photo-1618512496249-4d73e0be78d6?w=400&h=300&fit=crop' },
    { id: 10, name: 'Green Bell Peppers', category: 'Vegetable', price: 4.49, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=300&fit=crop' },
    { id: 11, name: 'Grapes', category: 'Fruit', price: 6.99, image: 'https://images.unsplash.com/photo-1594911835414-b07b782b80f5?w=400&h=300&fit=crop' },
    { id: 12, name: 'Broccoli', category: 'Vegetable', price: 4.99, image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=400&h=300&fit=crop' }
];

// ===== Shopping Cart =====
let cart = [];

// ===== Load Cart from LocalStorage =====
function loadCart() {
    const savedCart = localStorage.getItem('hamiCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// ===== Save Cart to LocalStorage =====
function saveCart() {
    localStorage.setItem('hamiCart', JSON.stringify(cart));
}

// ===== Add to Cart by ID =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    
    // Show notification
    showNotification('Added to cart!');
}

// ===== Remove from Cart =====
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// ===== Update Cart Quantity =====
function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartUI();
        }
    }
}

// ===== Calculate Cart Total =====
function calculateCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
}

// ===== Update Cart UI =====
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty"><p>Your cart is empty</p></div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove item">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
        `).join('');
    }
    
    // Update cart total
    cartTotal.textContent = calculateCartTotal();
}

// ===== Show Notification =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===== Render Products =====
function renderProducts(productsToRender = products) {
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '';
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
        productsGrid.innerHTML = productsToRender.map(product => `
            <div class="product-card">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-image-catalog">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3>${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// ===== Filter Products =====
function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    
    let filtered = products.filter(product => {
        // Search filter
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        
        // Category filter
        const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
        
        // Price filter
        const matchesPrice = priceFilter === 'all' || product.price <= parseFloat(priceFilter);
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
    
    renderProducts(filtered);
}

// ===== Clear Filters =====
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('priceFilter').value = 'all';
    filterProducts();
}

// ===== Cart Sidebar Controls =====
function openCart() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    showNotification('Thank you for your order! (This is a demo)');
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Load cart from localStorage
    loadCart();
    
    // Render all products
    renderProducts();
    
    // Setup search input listener
    document.getElementById('searchInput').addEventListener('input', filterProducts);
    
    // Setup filter listeners
    document.getElementById('categoryFilter').addEventListener('change', filterProducts);
    document.getElementById('priceFilter').addEventListener('change', filterProducts);
    
    // Setup clear filters button
    document.getElementById('clearFilters').addEventListener('click', clearFilters);
    
    // Setup cart icon listener
    document.getElementById('cartIcon').addEventListener('click', openCart);
    
    // Setup close cart listener
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    
    // Setup checkout button
    document.getElementById('checkoutBtn').addEventListener('click', checkout);
    
    // Close cart on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
        }
    });
});

