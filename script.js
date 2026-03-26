/**
 * BACKLANE - Premium Streetwear eCommerce
 * Core Functionality
 */

// Product Data
const PRODUCTS = [
    {
        id: 1,
        name: "Shadow Oversized Hoodie",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 2,
        name: "Void Cargo Pants",
        price: 145.00,
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 3,
        name: "Ghost Graphic Tee",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 4,
        name: "Onyx Bomber Jacket",
        price: 210.00,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 5,
        name: "Phantom Beanie",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1576871337622-98d48d43c95c?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 6,
        name: "Cipher Tech Vest",
        price: 180.00,
        image: "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 7,
        name: "Neon Night Shorts",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: 8,
        name: "Stealth Runner Cap",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=600"
    }
];

// State
let cart = [];

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const productGrid = document.getElementById('product-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartTriggers = document.querySelectorAll('.cart-trigger');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalValue = document.getElementById('cart-total-value');
const cartCountBadges = document.querySelectorAll('.cart-count');
const newsletterForm = document.getElementById('newsletter-form');
const transitionOverlay = document.querySelector('.page-transition');

/**
 * Initialize Application
 */
function init() {
    renderProducts();
    setupEventListeners();
    handleScroll();
    setupIntersectionObserver();
    
    // Initial transition effect
    setTimeout(() => {
        transitionOverlay.classList.remove('active');
    }, 100);
}

/**
 * Render Products to Grid
 */
function renderProducts() {
    if (!productGrid) return;
    
    productGrid.innerHTML = PRODUCTS.map(product => `
        <div class="product-card reveal">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" referrerPolicy="no-referrer">
                <div class="add-to-cart-overlay" onclick="addToCart(${product.id})">
                    ADD TO BAG
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

/**
 * Add Item to Cart
 */
window.addToCart = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    toggleCart(true);
};

/**
 * Update Cart UI
 */
function updateCartUI() {
    // Update Badges
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadges.forEach(badge => {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });

    // Update Items List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your bag is empty.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img" referrerPolicy="no-referrer">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.quantity} x $${item.price.toFixed(2)}</p>
                    <button onclick="removeFromCart(${item.id})" style="background:none;border:none;color:red;font-size:0.7rem;cursor:pointer;margin-top:0.5rem;text-transform:uppercase;font-weight:700;">Remove</button>
                </div>
            </div>
        `).join('');
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalValue.textContent = `$${total.toFixed(2)}`;
}

/**
 * Remove Item from Cart
 */
window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

/**
 * Toggle Cart Sidebar
 */
function toggleCart(show) {
    if (show) {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

/**
 * Handle Scroll Events
 */
function handleScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

/**
 * Setup Event Listeners
 */
function setupEventListeners() {
    // Scroll
    window.addEventListener('scroll', handleScroll);

    // Mobile Menu
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuToggle.querySelector('i').setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });

    // Cart Sidebar
    cartTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => toggleCart(true));
    });

    closeCartBtn.addEventListener('click', () => toggleCart(false));
    cartOverlay.addEventListener('click', () => toggleCart(false));

    // Newsletter
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            alert(`THANK YOU FOR JOINING, ${email.toUpperCase()}.`);
            newsletterForm.reset();
        });
    }

    // Smooth Scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Setup Intersection Observer for Reveal Animations
 */
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing after reveal
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial reveal elements
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    
    // Observe dynamic elements after they are rendered
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(el => observer.observe(el));
    }, 500);
}

// Run Init
document.addEventListener('DOMContentLoaded', init);
