// ==========================================================================
// Luxe Bite - Application Logic
// ==========================================================================

// --- UTILITIES ---
function escapeHTML(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

const getSafeId = (str) => 'cat-' + str.toLowerCase().replace(/[^a-z0-9]/g, '-');

// --- DATA ---
const menuData = [
    // Thali
    { id: 't1', name: 'Thali', category: 'Thali', price: 210, desc: '4 Tawa Roti, Rice, 1 Seasonal Sabzi, Dal Fry, Paneer Sabzi, Salad, Achar', isBestSeller: false },
    { id: 't2', name: 'Deluxe Thali', category: 'Thali', price: 300, desc: '4 Butter Tawa Roti, Jeera Rice, Paneer Sabzi, 1 Seasonal Sabzi, Dal Fry, Salad, Gulab Jamun, Boondi Raita, Achar', isBestSeller: true },
    
    // Breakfast
    { id: 'b1', name: 'Puri Sabji', category: 'Breakfast', price: 110, desc: 'Classic Indian breakfast.', isBestSeller: false, image: 'image/poori sabji,jpg.jpg.jpeg' },
    { id: 'b2', name: 'Extra Puri', category: 'Breakfast', price: 15, desc: 'Single piece.', isBestSeller: false, image: 'image/Extra poori .jpg.jpeg' },
    { id: 'b3', name: 'Pav Bhaji', category: 'Breakfast', price: 110, desc: 'Spicy mashed vegetables served with soft bread rolls.', isBestSeller: false, image: 'image/pav bhaji.jpg.jpeg' },
    { id: 'b4', name: 'Extra Pav', category: 'Breakfast', price: 30, desc: 'Pair of pavs.', isBestSeller: false, image: 'image/extra pav.jpg.jpeg' },
    { id: 'b5', name: 'Plain Maggie', category: 'Breakfast', price: 80, desc: 'Everyone\'s favorite instant noodles.', isBestSeller: false, image: 'image/plain maggie.jpg.jpeg' },
    { id: 'b6', name: 'Cheese Maggie', category: 'Breakfast', price: 95, desc: 'Maggie topped with generous cheese.', isBestSeller: false, image: 'image/cheese maggie.jpg.jpeg' },
    { id: 'b7', name: 'Veg Maggie', category: 'Breakfast', price: 110, desc: 'Maggie cooked with mixed vegetables.', isBestSeller: false, image: 'image/veg maggie.jpg.jpeg' },
    { id: 'b8', name: 'Poha', category: 'Breakfast', price: 79, desc: 'Light and fluffy flattened rice dish.', isBestSeller: false },
    
    // Chinese
    { id: 'c1', name: 'Veg Chowmein (Half)', category: 'Chinese', price: 100, desc: 'Stir-fried noodles with vegetables.', isBestSeller: false, image: 'image/Chowmein.jpg.jpeg' },
    { id: 'c2', name: 'Veg Chowmein (Full)', category: 'Chinese', price: 190, desc: 'Stir-fried noodles with vegetables.', isBestSeller: false, image: 'image/Chowmein.jpg.jpeg' },
    { id: 'c3', name: 'Paneer Chilli (Half)', category: 'Chinese', price: 120, desc: 'Spicy and tangy paneer chunks.', isBestSeller: false, image: 'image/chilli paneer dry.jpg.jpeg' },
    { id: 'c4', name: 'Paneer Chilli (Full)', category: 'Chinese', price: 230, desc: 'Spicy and tangy paneer chunks.', isBestSeller: false, image: 'image/chilli paneer dry.jpg.jpeg' },
    { id: 'c5', name: 'Paneer Chilli Gravy (Half)', category: 'Chinese', price: 115, desc: 'Paneer chilli in a rich sauce.', isBestSeller: false },
    { id: 'c6', name: 'Paneer Chilli Gravy (Full)', category: 'Chinese', price: 220, desc: 'Paneer chilli in a rich sauce.', isBestSeller: false },
    { id: 'c7', name: 'Veg Fried Rice (Half)', category: 'Chinese', price: 145, desc: 'Wok-tossed rice with veggies.', isBestSeller: false, image: 'image/fried rice.jpg.jpeg' },
    { id: 'c8', name: 'Veg Fried Rice (Full)', category: 'Chinese', price: 285, desc: 'Wok-tossed rice with veggies.', isBestSeller: false, image: 'image/fried rice.jpg.jpeg' },
    { id: 'c9', name: 'Paneer Fried Rice (Half)', category: 'Chinese', price: 160, desc: 'Fried rice with paneer cubes.', isBestSeller: false, image: 'image/paneer fried rice.jpg.jpeg' },
    { id: 'c10', name: 'Paneer Fried Rice (Full)', category: 'Chinese', price: 310, desc: 'Fried rice with paneer cubes.', isBestSeller: false, image: 'image/paneer fried rice.jpg.jpeg' },
    
    // Main Course
    { id: 'm1', name: 'Paneer Bhujiya (Half)', category: 'Main Course', price: 175, desc: 'Scrambled paneer with spices.', isBestSeller: false, image: 'image/paneer bhujiya .jpg.jpeg' },
    { id: 'm2', name: 'Paneer Bhujiya (Full)', category: 'Main Course', price: 350, desc: 'Scrambled paneer with spices.', isBestSeller: false, image: 'image/paneer bhujiya .jpg.jpeg' },
    { id: 'm3', name: 'Matar Paneer (Half)', category: 'Main Course', price: 150, desc: 'Peas and paneer in tomato gravy.', isBestSeller: false, image: 'image/matar paneer.jpg.jpeg' },
    { id: 'm4', name: 'Matar Paneer (Full)', category: 'Main Course', price: 280, desc: 'Peas and paneer in tomato gravy.', isBestSeller: false, image: 'image/matar paneer.jpg.jpeg' },
    { id: 'm5', name: 'Paneer Butter Masala', category: 'Main Course', price: 299, desc: 'Creamy tomato gravy with cottage cheese.', isBestSeller: true, image: 'image/paneer butter masala .jpg.jpeg' },
    { id: 'm6', name: 'Kadhai Paneer', category: 'Main Course', price: 299, desc: 'Spicy paneer cooked in a traditional kadhai.', isBestSeller: false, image: 'image/kadhai paneer.jpg.jpeg' },
    { id: 'm7', name: 'Aloo Do Pyaza', category: 'Main Course', price: 280, desc: 'Potatoes cooked with lots of onions.', isBestSeller: false, image: 'image/aaloo do pyaza.jpg.jpeg' },
    { id: 'm8', name: 'Aloo Dum', category: 'Main Course', price: 260, desc: 'Slow-cooked spiced potatoes.', isBestSeller: false, image: 'image/aaloo dum.jpg.jpeg' },
    { id: 'm9', name: 'Aloo Mutter Curry', category: 'Main Course', price: 160, desc: 'Potato and peas curry.', isBestSeller: false, image: 'image/aaloo mutter gravy.jpg.jpeg' },
    { id: 'm10', name: 'Aloo Jeera', category: 'Main Course', price: 160, desc: 'Cumin flavored dry potatoes.', isBestSeller: false, image: 'image/aaloo jeera,jpg.jfif.jpeg' },
    
    // Dals
    { id: 'd1', name: 'Dal Fry', category: 'Dals', price: 175, desc: 'Tempered yellow lentils.', isBestSeller: false, image: 'image/dal fry.jpg.jpeg' },
    { id: 'd2', name: 'Dal Tadka', category: 'Dals', price: 190, desc: 'Yellow lentils with double tempering.', isBestSeller: false, image: 'image/dal tadka.jpg.jpeg' },
    { id: 'd3', name: 'Dal Butter', category: 'Dals', price: 190, desc: 'Creamy and buttery lentils.', isBestSeller: false, image: 'image/dal butter.jpg.jpeg' },
    
    // Rice
    { id: 'r1', name: 'Mutter Pulao', category: 'Rice', price: 200, desc: 'Fragrant rice cooked with green peas.', isBestSeller: false, image: 'image/mutter pulao.jpg.jpeg' },
    { id: 'r2', name: 'Veg Pulao', category: 'Rice', price: 200, desc: 'Rice cooked with mixed vegetables.', isBestSeller: false, image: 'image/veg pulao.jpg.jpeg' },
    { id: 'r3', name: 'Paneer Pulao', category: 'Rice', price: 260, desc: 'Rice cooked with paneer chunks.', isBestSeller: false, image: 'image/paneer pulao.jpg.jpeg' },
    { id: 'r4', name: 'Plain Rice (Half)', category: 'Rice', price: 75, desc: 'Steamed basmati rice.', isBestSeller: false, image: 'image/plain rice.jpg.jpeg' },
    { id: 'r5', name: 'Plain Rice (Full)', category: 'Rice', price: 120, desc: 'Steamed basmati rice.', isBestSeller: false, image: 'image/plain rice.jpg.jpeg' },
    { id: 'r6', name: 'Jeera Rice (Half)', category: 'Rice', price: 100, desc: 'Cumin tempered rice.', isBestSeller: false },
    { id: 'r7', name: 'Jeera Rice (Full)', category: 'Rice', price: 185, desc: 'Cumin tempered rice.', isBestSeller: false },
    
    // Roti & Paratha
    { id: 'ro1', name: 'Aloo Paratha (2 pcs)', category: 'Roti & Paratha', price: 95, desc: 'Stuffed potato flatbread.', isBestSeller: false, image: 'image/aaloo paratha.jpg.jpeg' },
    { id: 'ro2', name: 'Paneer Paratha (2 pcs)', category: 'Roti & Paratha', price: 135, desc: 'Stuffed paneer flatbread.', isBestSeller: false, image: 'image/paneer paratha.jpg.jpeg' },
    { id: 'ro3', name: 'Veg Paratha (2 pcs)', category: 'Roti & Paratha', price: 105, desc: 'Mixed vegetable stuffed flatbread.', isBestSeller: false, image: 'image/veg paratha.jpg.jpeg' },
    { id: 'ro4', name: 'Plain Tawa Roti', category: 'Roti & Paratha', price: 15, desc: 'Whole wheat flatbread.', isBestSeller: false, image: 'image/tawa roti.jpg.jpeg' },
    { id: 'ro5', name: 'Butter Tawa Roti', category: 'Roti & Paratha', price: 18, desc: 'Whole wheat flatbread with butter.', isBestSeller: false, image: 'image/tawa butter roti.jpg.jpeg' },
    
    // Raita & Salad
    { id: 'rs1', name: 'Plain Raita', category: 'Raita & Salad', price: 105, desc: 'Spiced yogurt.', isBestSeller: false, image: 'image/plian raita .jpg.jpeg' },
    { id: 'rs2', name: 'Boondi Raita', category: 'Raita & Salad', price: 150, desc: 'Yogurt with gram flour pearls.', isBestSeller: false, image: 'image/boondi raita.jpg.jpeg' },
    { id: 'rs3', name: 'Plain Curd', category: 'Raita & Salad', price: 110, desc: 'Fresh yogurt.', isBestSeller: false, image: 'image/plain curd.jpg.jpeg' },
    { id: 'rs4', name: 'Salad', category: 'Raita & Salad', price: 65, desc: 'Fresh cucumber, tomato, and onion.', isBestSeller: false, image: 'image/salad.jpg.jpeg' },
    { id: 'rs5', name: 'Papad', category: 'Raita & Salad', price: 25, desc: 'Crispy lentil wafer.', isBestSeller: false, image: 'image/papad.jpg.jpeg' },
    
    // Beverages & Sweets
    { id: 'bv1', name: 'Water Bottle (Small)', category: 'Beverages & Sweets', price: 10, desc: 'Packaged drinking water.', isBestSeller: false, image: 'image/water bottle.jpg.jpeg' },
    { id: 'bv2', name: 'Water Bottle (Large)', category: 'Beverages & Sweets', price: 20, desc: 'Packaged drinking water.', isBestSeller: false, image: 'image/water bottle.jpg.jpeg' },
    { id: 'bv3', name: 'Cold Drink', category: 'Beverages & Sweets', price: 40, desc: 'Assorted soft drinks (Base price).', isBestSeller: false, image: 'image/cold drink.jpg.jpeg' },
    { id: 'bv4', name: 'Tea', category: 'Beverages & Sweets', price: 30, desc: 'Hot Indian milk tea.', isBestSeller: false, image: 'image/tea.jpg.jpeg' },
    { id: 'bv5', name: 'Coffee', category: 'Beverages & Sweets', price: 45, desc: 'Hot milk coffee.', isBestSeller: false },
    { id: 'bv6', name: 'Cold Coffee', category: 'Beverages & Sweets', price: 165, desc: 'Chilled creamy coffee.', isBestSeller: false },
    { id: 'bv7', name: 'Gulab Jamun (2 pcs)', category: 'Beverages & Sweets', price: 52, desc: 'Sweet milk solid dumplings.', isBestSeller: false, image: 'image/guloab jamun .jpg.jpeg' },
    { id: 'bv8', name: 'Milk with Sugar', category: 'Beverages & Sweets', price: 45, desc: 'Warm sweetened milk.', isBestSeller: false, image: 'image/milk with sugar.jpg.jpeg' }
];

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

// --- STATE ---
let cart = {};

// --- DOM ELEMENTS ---
const elements = {};

function initDOM() {
    elements.menuGrid = document.getElementById('menu-grid');
    elements.categoriesScroll = document.querySelector('.categories-scroll');
    elements.searchInput = document.getElementById('search-input');
    elements.floatingCartBtn = document.getElementById('floating-cart-btn');
    elements.cartOverlay = document.getElementById('cart-overlay');
    elements.cartDrawer = document.getElementById('cart-drawer');
    elements.closeCartBtn = document.getElementById('close-cart');
    elements.cartItemsContainer = document.getElementById('cart-items');
    
    // Mobile menu elements
    elements.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    elements.mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    elements.mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
    elements.closeMobileMenuBtn = document.getElementById('close-mobile-menu');
    elements.mobileCategoryList = document.getElementById('mobile-category-list');
    
    elements.heroOrderBtn = document.getElementById('hero-order-btn');
    elements.placeOrderBtn = document.getElementById('place-order-btn');
    
    // Checkout form
    elements.formError = document.getElementById('form-error');
    elements.guestName = document.getElementById('guest-name');
    elements.hotelName = document.getElementById('hotel-name');
    elements.roomNumber = document.getElementById('room-number');
    elements.phoneNumber = document.getElementById('phone-number');
    elements.specialInstructions = document.getElementById('special-instructions');
    
    // Cart Summary
    elements.cartCount = document.getElementById('cart-count');
    elements.cartTotalPreviewAmount = document.getElementById('cart-total-preview-amount');
    elements.subtotalAmount = document.getElementById('subtotal-amount');
    elements.deliveryAmount = document.getElementById('delivery-amount');
    elements.totalAmount = document.getElementById('total-amount');
    elements.deliveryChargeRow = document.getElementById('delivery-charge-row');
}

// --- INITIALIZATION ---
function init() {
    initDOM();
    renderCategories();
    renderMobileMenu();
    renderMenu(menuData);
    setupEventListeners();
    updateCartUI();
}

// --- RENDERERS ---
function renderCategories() {
    const categories = [...new Set(menuData.map(item => item.category))];
    const html = categories.map((cat, index) => {
        const safeCat = escapeHTML(cat);
        const activeClass = index === 0 ? 'active' : '';
        return `<div class="category-chip ${activeClass}" data-category="${safeCat}">${safeCat}</div>`;
    }).join('');
    elements.categoriesScroll.innerHTML = html;
}

function renderMobileMenu() {
    const customMenu = [
        { label: 'Main Course', target: 'Main Course' },
        { label: 'Sweets', target: 'Beverages & Sweets' },
        { label: 'Snacks', target: 'Breakfast' },
        { label: 'Beverages', target: 'Beverages & Sweets' }
    ];

    const availableCategories = [...new Set(menuData.map(item => item.category))];
    
    const html = customMenu.map((item) => {
        const isAvailable = availableCategories.includes(item.target);
        if (isAvailable) {
            const safeCat = escapeHTML(item.target);
            return `<li><a href="#" data-category="${safeCat}">${escapeHTML(item.label)}</a></li>`;
        } else {
            return `<li><span class="coming-soon-link">${escapeHTML(item.label)} <small class="coming-soon-badge">Coming Soon</small></span></li>`;
        }
    }).join('');
    
    if (elements.mobileCategoryList) {
        elements.mobileCategoryList.innerHTML = html;
    }
}

function getQtyControlHTML(id, qty) {
    const safeId = escapeHTML(id);
    return `
        <div class="qty-control">
            <button class="qty-btn" onclick="decrementItem('${safeId}')"><i data-feather="minus"></i></button>
            <span class="qty-value">${qty}</span>
            <button class="qty-btn" onclick="addToCart('${safeId}')"><i data-feather="plus"></i></button>
        </div>
    `;
}

function createFoodCardHTML(item, qty) {
    const safeId = escapeHTML(item.id);
    const safeName = escapeHTML(item.name);
    const safeDesc = escapeHTML(item.desc);
    const safePrice = escapeHTML(String(item.price));
    
    const badgeHTML = item.isBestSeller ? '<div class="best-seller-badge">Best Seller</div>' : '';
    const classNames = `food-card ${item.isBestSeller ? 'best-seller' : ''}`;
    const actionHTML = qty > 0 ? getQtyControlHTML(item.id, qty) : `<button class="add-btn" onclick="addToCart('${safeId}')">Add</button>`;

    return `
        <div class="${classNames}">
            ${badgeHTML}
            <img src="${item.image || PLACEHOLDER_IMAGE}" alt="${safeName}" class="food-image" loading="lazy">
            <div class="food-details">
                <h3 class="food-name">${safeName}</h3>
                <p class="food-desc">${safeDesc}</p>
                <div class="food-footer">
                    <span class="food-price">₹${safePrice}</span>
                    <div class="action-area" id="action-${safeId}">
                        ${actionHTML}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderMenu(items) {
    if (items.length === 0) {
        elements.menuGrid.innerHTML = '<p style="text-align:center; padding: 40px; color: var(--text-muted);">No dishes found.</p>';
        if (typeof feather !== 'undefined') feather.replace();
        return;
    }

    // Group items by category
    const groupedItems = items.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {});

    let html = '';
    
    for (const [category, catItems] of Object.entries(groupedItems)) {
        const safeCategory = escapeHTML(category);
        const sectionId = getSafeId(category);
        
        html += `
            <div class="category-section" id="${sectionId}">
                <h2 class="category-title">${safeCategory}</h2>
                <div class="items-grid">
        `;
        
        html += catItems.map(item => {
            const qty = cart[item.id] ? cart[item.id].quantity : 0;
            return createFoodCardHTML(item, qty);
        }).join('');
        
        html += `
                </div>
            </div>
        `;
    }
    
    elements.menuGrid.innerHTML = html;
    
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
}

// --- CART LOGIC ---
window.addToCart = function(id) {
    if (cart[id]) {
        cart[id].quantity++;
    } else {
        const item = menuData.find(i => i.id === id);
        cart[id] = { ...item, quantity: 1 };
    }
    updateItemUI(id);
    updateCartUI();
};

window.decrementItem = function(id) {
    if (cart[id]) {
        cart[id].quantity--;
        if (cart[id].quantity <= 0) {
            delete cart[id];
        }
        updateItemUI(id);
        updateCartUI();
    }
};

window.removeItem = function(id) {
    if (cart[id]) {
        delete cart[id];
        updateItemUI(id);
        updateCartUI();
    }
};

function updateItemUI(id) {
    const actionArea = document.getElementById(`action-${id}`);
    if (actionArea) {
        const qty = cart[id] ? cart[id].quantity : 0;
        actionArea.innerHTML = qty > 0 ? getQtyControlHTML(id, qty) : `<button class="add-btn" onclick="addToCart('${escapeHTML(id)}')">Add</button>`;
        if (typeof feather !== 'undefined') feather.replace();
    }
}

function updateCartUI() {
    let totalItems = 0;
    let subtotal = 0;
    let drawerHtml = '';
    
    for (const id in cart) {
        const item = cart[id];
        totalItems += item.quantity;
        subtotal += item.price * item.quantity;
        
        const safeName = escapeHTML(item.name);
        const safePrice = escapeHTML(String(item.price));
        
        drawerHtml += `
            <div class="cart-item">
                <img src="${item.image || PLACEHOLDER_IMAGE}" alt="${safeName}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-name">${safeName}</div>
                    <div class="cart-item-price">₹${safePrice} x ${item.quantity}</div>
                </div>
                <div class="cart-item-actions">
                    ${getQtyControlHTML(item.id, item.quantity)}
                </div>
            </div>
        `;
    }
    
    const deliveryCharge = (subtotal > 0 && subtotal < 150) ? 25 : 0;
    const total = subtotal + deliveryCharge;
    
    elements.cartCount.innerText = totalItems;
    elements.cartTotalPreviewAmount.innerText = total;
    
    if (totalItems > 0) {
        elements.floatingCartBtn.classList.add('visible');
        elements.cartItemsContainer.innerHTML = drawerHtml;
    } else {
        elements.floatingCartBtn.classList.remove('visible');
        elements.cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i data-feather="shopping-cart"></i>
                <p>Your cart is empty.</p>
            </div>
        `;
    }
    
    elements.subtotalAmount.innerText = subtotal;
    elements.deliveryAmount.innerText = deliveryCharge;
    elements.totalAmount.innerText = total;
    
    if (subtotal === 0 || deliveryCharge === 0) {
        elements.deliveryChargeRow.style.display = 'none';
    } else {
        elements.deliveryChargeRow.style.display = 'flex';
    }
    
    if (typeof feather !== 'undefined') feather.replace();
}

function closeCart() {
    elements.cartOverlay.classList.remove('active');
    elements.cartDrawer.classList.remove('active');
}

function closeMobileMenu() {
    if (elements.mobileMenuOverlay) elements.mobileMenuOverlay.classList.remove('active');
    if (elements.mobileMenuDrawer) elements.mobileMenuDrawer.classList.remove('active');
}

function showError(msg) {
    elements.formError.innerText = msg;
}

// --- WHATSAPP ORDER ---
function placeOrder() {
    if (Object.keys(cart).length === 0) {
        showError("Please add items to your cart first.");
        return;
    }

    const guestName = elements.guestName.value.trim();
    const hotelName = elements.hotelName.value.trim();
    const roomNumber = elements.roomNumber.value.trim();
    const phoneNumber = elements.phoneNumber.value.trim();
    const notes = elements.specialInstructions.value.trim();

    if (!guestName || !hotelName || !roomNumber) {
        showError("Please fill in all required fields (*)");
        return;
    }

    showError(""); // Clear error

    let subtotal = 0;
    let itemsText = "";
    
    for (const id in cart) {
        const item = cart[id];
        subtotal += item.price * item.quantity;
        itemsText += `${item.quantity} x ${item.name} - ₹${item.price * item.quantity}\n`;
    }

    const deliveryCharge = (subtotal > 0 && subtotal < 150) ? 25 : 0;
    const total = subtotal + deliveryCharge;

    let message = `Hello Luxe Bite,\n\nI'd like to place an order.\n\n`;
    message += `Guest Name:\n${guestName}\n\n`;
    message += `Hotel:\n${hotelName}\n\n`;
    message += `Room Number:\n${roomNumber}\n\n`;
    if (phoneNumber) message += `Phone:\n${phoneNumber}\n\n`;
    
    message += `--------------------------------\n\n`;
    message += `Items\n\n${itemsText}\n`;
    
    if (deliveryCharge > 0) {
        message += `Delivery Charge - ₹${deliveryCharge}\n`;
    }
    
    message += `--------------------------------\n\n`;
    message += `Total\n₹${total}\n\n`;
    
    if (notes) {
        message += `Special Instructions\n${notes}\n\n`;
    }
    
    message += `Thank You.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918960896555?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    if (elements.mobileMenuBtn) {
        elements.mobileMenuBtn.addEventListener('click', () => {
            elements.mobileMenuOverlay.classList.add('active');
            elements.mobileMenuDrawer.classList.add('active');
        });
    }

    if (elements.closeMobileMenuBtn) {
        elements.closeMobileMenuBtn.addEventListener('click', closeMobileMenu);
    }
    
    if (elements.mobileMenuOverlay) {
        elements.mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }

    if (elements.mobileCategoryList) {
        elements.mobileCategoryList.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link) {
                e.preventDefault();
                const category = link.dataset.category;
                const targetSection = document.getElementById(getSafeId(category));
                
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    closeMobileMenu();
                }
            }
        });
    }

    elements.floatingCartBtn.addEventListener('click', () => {
        elements.cartOverlay.classList.add('active');
        elements.cartDrawer.classList.add('active');
    });
    
    elements.closeCartBtn.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);
    
    if (elements.heroOrderBtn) {
        elements.heroOrderBtn.addEventListener('click', () => {
            if(Object.keys(cart).length === 0) {
                document.querySelector('#menu-section').scrollIntoView({ behavior: 'smooth' });
            } else {
                elements.cartOverlay.classList.add('active');
                elements.cartDrawer.classList.add('active');
            }
        });
    }

    elements.searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const filtered = menuData.filter(item => 
            item.name.toLowerCase().includes(query) || 
            item.desc.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
        renderMenu(filtered);
    });

    setupDragScroll();

    elements.categoriesScroll.addEventListener('click', (e) => {
        const chip = e.target.closest('.category-chip');
        if (chip) {
            document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            
            const category = chip.dataset.category;
            const targetSection = document.getElementById(getSafeId(category));
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });

    elements.placeOrderBtn.addEventListener('click', placeOrder);
}

function setupDragScroll() {
    let isDown = false;
    let isDragging = false;
    let startX;
    let scrollLeft;

    elements.categoriesScroll.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse') return;
        isDown = true;
        isDragging = false;
        startX = e.pageX - elements.categoriesScroll.offsetLeft;
        scrollLeft = elements.categoriesScroll.scrollLeft;
    });

    elements.categoriesScroll.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        isDown = false;
        isDragging = false;
    });

    elements.categoriesScroll.addEventListener('pointerup', (e) => {
        if (e.pointerType !== 'mouse') return;
        isDown = false;
        setTimeout(() => isDragging = false, 50);
    });

    elements.categoriesScroll.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        if (!isDown) return;
        const x = e.pageX - elements.categoriesScroll.offsetLeft;
        const walk = x - startX;
        
        if (Math.abs(walk) > 3) {
            isDragging = true; 
            e.preventDefault();
            elements.categoriesScroll.scrollLeft = scrollLeft - (walk * 2);
        }
    });

    // Prevent click on drag
    elements.categoriesScroll.addEventListener('click', (e) => {
        if (isDragging) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);
}

// --- BOOTSTRAP ---
document.addEventListener('DOMContentLoaded', init);
