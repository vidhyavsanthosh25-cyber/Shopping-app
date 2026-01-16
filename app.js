/**
 * LuxeMarket - Main Logic
 */

// --- Global State ---
const State = {
    user: null, // { name, email, phone, place }
    products: [],
    cart: [],
    searchQuery: '',
    currentView: 'auth', // 'auth' | 'home'
};

// --- Mock Data ---
const MOCK_PRODUCTS = [
    { id: 1, title: 'Wireless Headphones', price: 19999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
    { id: 2, title: 'Smart Watch Series 7', price: 24999, category: 'Wearables', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
    { id: 3, title: 'Premium Backpack', price: 4499, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80' },
    { id: 4, title: 'Mechanical Keyboard', price: 8999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a05c?w=500&q=80' },
    { id: 5, title: 'Gaming Mouse', price: 3499, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80' },
    { id: 6, title: 'Sunglasses', price: 2999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80' },
    { id: 7, title: 'Minimalist Chair', price: 12999, category: 'Furniture', image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&q=80' },
    { id: 8, title: 'Ceramic Pot', price: 1299, category: 'Home', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80' },
];

State.products = MOCK_PRODUCTS;

// --- DOM Elements ---
const app = document.getElementById('app');

// --- Icons ---
const initIcons = () => {
    if (window.lucide) {
        window.lucide.createIcons();
    }
};

// --- Mascot Logic ---
const Mascot = {
    jokes: [
        "Why did the credit card go to jail? It was charged!",
        "I'm helping the economy!",
        "Shopping is cheaper than therapy!",
        "Money can't buy happiness, but it can buy headphones!",
        "Add to cart: The adult version of wishful thinking.",
    ],

    element: null,
    overlay: null,
    bubble: null,

    // State
    pos: 0,
    direction: 1, // 1 = right, -1 = left
    speed: 1.5,
    isPatrolling: true,

    init() {
        if (document.getElementById('mascot-overlay')) return;

        const overlay = document.createElement('div');
        overlay.id = 'mascot-overlay';
        overlay.className = 'mascot-overlay facing-right walking';

        overlay.innerHTML = `
            <div id="mascot-bubble" class="speech-bubble">Let's go shopping!</div>
            <img src="mascot.png" id="mascot-image" class="mascot-image" alt="Mascot">
        `;

        document.body.appendChild(overlay);
        this.overlay = overlay;
        this.element = document.getElementById('mascot-image');
        this.bubble = document.getElementById('mascot-bubble');

        // Start Patrol
        this.startPatrol();

        // Random chatter
        setInterval(() => {
            if (this.isPatrolling && Math.random() > 0.8) this.sayRandom();
        }, 10000);
    },

    startPatrol() {
        this.pos = 0;
        const animate = () => {
            if (!this.overlay) return;

            if (this.isPatrolling) {
                // Move
                this.pos += this.speed * this.direction;

                // Boundaries
                const maxPos = window.innerWidth - 100; // 100 is width

                if (this.pos > maxPos) {
                    this.direction = -1;
                    this.overlay.classList.remove('facing-right');
                    this.overlay.classList.add('facing-left');
                } else if (this.pos < 0) {
                    this.direction = 1;
                    this.overlay.classList.remove('facing-left');
                    this.overlay.classList.add('facing-right');
                }

                this.overlay.style.transform = `translateX(${this.pos}px)`;
            }

            requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    },

    say(text) {
        if (!this.bubble) return;
        this.bubble.textContent = text;
        this.bubble.classList.add('visible');
        setTimeout(() => this.bubble && this.bubble.classList.remove('visible'), 3000);
    },

    sayRandom() {
        this.say(this.jokes[Math.floor(Math.random() * this.jokes.length)]);
    },

    emotion(type) {
        if (!this.overlay) return;

        // Pause patrol
        this.isPatrolling = false;
        this.overlay.classList.remove('walking');

        // Clear previous emotions
        this.overlay.classList.remove('crying', 'smiling');

        // Add new emotion
        this.overlay.classList.add(type);

        // Reset after 2s
        setTimeout(() => {
            this.overlay.classList.remove(type);
            this.overlay.classList.add('walking');
            this.isPatrolling = true;
        }, 2000);
    }
};

// --- Render Logic ---

function renderApp() {
    app.innerHTML = '';

    if (!State.user) {
        renderAuthForm();
    } else {
        renderLayout();
        renderProductList();
        renderCartIndicator();
        Mascot.init(); // Initialize mascot
    }

    initIcons();
}

function renderAuthForm() {
    const container = document.createElement('div');
    container.className = 'container flex items-center justify-center animate-fade-in';
    container.style.minHeight = '100vh';

    container.innerHTML = `
        <div class="glass" style="padding: 40px; border-radius: 24px; width: 100%; max-width: 420px;">
            <div style="text-align: center; margin-bottom: 30px;">
                <div style="width: 80px; height: 80px; background: rgba(255,255,255,0.1); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 25px var(--color-primary-glow);">
                     <img src="mascot.png" style="width: 60px; height: 60px; object-fit: contain;">
                </div>
                <h1 style="font-size: 2rem; font-weight: 700; background: linear-gradient(to right, #fff, #ccc); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">LuxeMarket</h1>
                <p style="color: var(--color-text-muted); margin-top: 8px;">Experience premium shopping</p>
            </div>
            
            <form id="auth-form" onsubmit="handleLogin(event)">
                <div class="input-group">
                    <label class="input-label">Full Name</label>
                    <input type="text" name="name" class="input-field" placeholder="John Doe" required>
                </div>
                
                <div class="input-group">
                    <label class="input-label">Email Address</label>
                    <input type="email" name="email" class="input-field" placeholder="john@example.com" required>
                </div>
                
                <div class="input-group">
                    <label class="input-label">Phone Number</label>
                    <input type="tel" name="phone" class="input-field" placeholder="+1 234 567 8900" required>
                </div>
                
                <div class="input-group">
                    <label class="input-label">Place/City</label>
                    <input type="text" name="place" class="input-field" placeholder="New York" required>
                </div>
                
                <button type="submit" class="btn-primary" style="width: 100%; margin-top: 10px;">
                    Enter Store <i data-lucide="arrow-right" style="width: 18px; vertical-align: middle; margin-left: 8px;"></i>
                </button>
            </form>
        </div>
    `;

    app.appendChild(container);
    initIcons();
}

function renderLayout() {
    const layout = document.createElement('div');
    layout.className = 'animate-fade-in';

    layout.innerHTML = `
        <header>
            <div class="container">
                <div class="glass header-content">
                    <div class="flex items-center gap-2">
                        <!-- Mascot Logo Replacement -->
                        <div class="mascot-logo-wrapper" style="transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            <img src="mascot.png" class="mascot-logo" alt="LuxeMarket">
                        </div>
                        <span style="font-weight: 700; font-size: 1.2rem;">LuxeMarket</span>
                    </div>
                    
                    <div class="search-bar">
                        <i data-lucide="search" class="search-icon"></i>
                        <input 
                            type="text" 
                            class="search-input" 
                            placeholder="Search for products..." 
                            value="${State.searchQuery}"
                            oninput="handleSearch(event)"
                        >
                    </div>
                    
                    <div class="flex items-center gap-4">
                        <div class="flex flex-col" style="text-align: right; display: none; @media(min-width: 768px){ display: flex; }">
                            <span style="font-size: 0.85rem; font-weight: 600;">${State.user ? State.user.name : ''}</span>
                            <span style="font-size: 0.75rem; color: var(--color-text-muted);">${State.user ? State.user.place : ''}</span>
                        </div>
                        
                        <button class="action-btn" onclick="toggleCart()">
                            <i data-lucide="shopping-cart" style="width: 20px;"></i>
                            <span id="cart-badge" class="cart-badge hidden">0</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>

        <main id="main-content" class="container">
            <!-- Product Grid Injected Here -->
        </main>
        
        <!-- Cart Modal Placeholder -->
        <div id="cart-modal-container"></div>
    `;

    app.appendChild(layout);
}

function renderProductList() {
    const main = document.getElementById('main-content');
    if (!main) return;

    // Filter products
    const filtered = State.products.filter(p =>
        p.title.toLowerCase().includes(State.searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(State.searchQuery.toLowerCase())
    );

    if (filtered.length === 0) {
        main.innerHTML = `
            <div style="text-align: center; padding: 60px; color: var(--color-text-muted);">
                <i data-lucide="search-x" style="width: 48px; height: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                <p>No products found for "${State.searchQuery}"</p>
            </div>
        `;
        return;
    }

    const grid = document.createElement('div');
    grid.className = 'product-grid animate-fade-in';

    grid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="card-image-wrapper">
                <img src="${product.image}" alt="${product.title}" class="card-image" loading="lazy">
                <div class="card-overlay">
                    <span class="category-tag">${product.category}</span>
                </div>
            </div>
            <div class="card-content">
                <h3 class="card-title">${product.title}</h3>
                <div class="card-price">₹${product.price.toLocaleString()}</div>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');

    main.innerHTML = '';
    main.appendChild(grid);
    initIcons();
}

function renderCartModal() {
    let overlay = document.getElementById('cart-overlay');

    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'cart-overlay';
        overlay.className = 'cart-modal-overlay';

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) toggleCart();
        });

        const sidebar = document.createElement('div');
        sidebar.id = 'cart-sidebar';
        sidebar.className = 'cart-sidebar glass';

        overlay.appendChild(sidebar);
        document.body.appendChild(overlay);
    }

    const sidebar = document.getElementById('cart-sidebar');
    const total = State.cart.reduce((sum, item) => sum + item.price, 0);

    sidebar.innerHTML = `
        <div class="flex items-center justify-between" style="padding: 24px; border-bottom: 1px solid rgba(255,255,255,0.1);">
            <h2 style="font-size: 1.5rem; font-weight: 600;">Your Cart (${State.cart.length})</h2>
            <button onclick="toggleCart()" style="background: none; color: white; padding: 8px;">
                <i data-lucide="x" style="width: 24px;"></i>
            </button>
        </div>
        
        <div style="flex: 1; overflow-y: auto; padding: 24px;">
            ${State.cart.length === 0 ? `
                <div style="text-align: center; margin-top: 40px; color: var(--color-text-muted);">
                    <i data-lucide="shopping-cart" style="width: 48px; height: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                    <p>Your cart is empty</p>
                </div>
            ` : State.cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" class="cart-item-image">
                    <div style="flex: 1;">
                        <div style="font-weight: 500; margin-bottom: 4px;">${item.title}</div>
                        <div style="color: var(--color-primary); font-weight: 600;">₹${item.price.toLocaleString()}</div>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="cart-footer">
            <div class="flex justify-between" style="margin-bottom: 20px; font-size: 1.1rem; font-weight: 600;">
                <span>Total</span>
                <span>₹${total.toLocaleString()}</span>
            </div>
            <button onclick="handleCheckout()" class="btn-primary" style="width: 100%; text-align: center; justify-content: center;" ${State.cart.length === 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
                Checkout Now
            </button>
        </div>
    `;

    initIcons();
}

// --- Actions ---

window.handleLogin = function (e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const user = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        place: formData.get('place')
    };

    if (user.name && user.email) {
        State.user = user;
        renderApp();
    }
};

window.handleSearch = function (e) {
    State.searchQuery = e.target.value;
    renderProductList();

    // Mascot Interaction
    if (State.searchQuery.length > 2) {
        Mascot.emotion('smiling');
        if (Math.random() > 0.8) Mascot.say("Ooh, I love that!");
    }
};

window.addToCart = function (productId) {
    const product = State.products.find(p => p.id === productId);
    if (product) {
        State.cart.push(product);
        renderCartIndicator();

        // Mascot Interaction
        Mascot.emotion('smiling'); // Jump/Smile
        if (Math.random() > 0.6) Mascot.say("In the bag!");

        const badge = document.getElementById('cart-badge');
        if (badge) {
            badge.style.transform = 'scale(1.5)';
            setTimeout(() => badge.style.transform = 'scale(1)', 200);
        }
    }
};

function renderCartIndicator() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const count = State.cart.length;
        badge.textContent = count;
        if (count > 0) badge.classList.remove('hidden');
        else badge.classList.add('hidden');
    }
}

window.toggleCart = function () {
    renderCartModal();
    const overlay = document.getElementById('cart-overlay');
    const sidebar = document.getElementById('cart-sidebar');

    if (overlay && sidebar) {
        if (overlay.classList.contains('open')) {
            overlay.classList.remove('open');
            sidebar.classList.remove('open');
        } else {
            overlay.classList.add('open');
            sidebar.classList.add('open');
        }
    }
};

window.handleCheckout = function () {
    if (State.cart.length === 0) return;

    const total = State.cart.reduce((sum, item) => sum + item.price, 0);

    if (confirm(`Confirm purchase of ₹${total.toLocaleString()}?`)) {
        State.cart = [];
        renderCartIndicator();
        toggleCart();

        const successModal = document.createElement('div');
        successModal.style.cssText = `
            position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 300;
            display: flex; align-items: center; justify-content: center; backdrop-filter: blur(8px);
        `;
        successModal.innerHTML = `
            <div class="glass animate-fade-in" style="padding: 40px; border-radius: 24px; text-align: center; max-width: 400px; border: 1px solid rgba(255,255,255,0.1);">
                <div style="width: 80px; height: 80px; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px;">
                    <i data-lucide="check" style="width: 40px; height: 40px; color: white;"></i>
                </div>
                <h2 style="font-size: 2rem; margin-bottom: 16px;">Order Placed!</h2>
                <p style="color: var(--color-text-muted); margin-bottom: 32px;">Thank you for shopping with LuxeMarket.</p>
                <button onclick="this.closest('div').parentElement.remove()" class="btn-primary">Continue Shopping</button>
            </div>
        `;
        document.body.appendChild(successModal);

        // Mascot Congratulations
        Mascot.act('animate-spin');
        Mascot.say("All yours! Enjoy!");

        initIcons();
    }
};

// --- Initialization ---
function init() {
    console.log('App Initializing...');
    renderApp();

    // Generic click handler for Mascot emotions
    document.addEventListener('click', (e) => {
        // If clicking something that isn't a button or input, maybe cry?
        // Or if clicking "Remove" (if we had it). 
        // For now, let's make him cry if you click the background (glass) without action
        if (e.target.classList && e.target.classList.contains('glass') && !e.target.closest('button')) {
            Mascot.emotion('crying');
            Mascot.say("Oops! Did you miss?");
        }
    });
}

// Start
init();
