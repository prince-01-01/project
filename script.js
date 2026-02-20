// ===== CONFIGURATION =====
const STORAGE_KEYS = {
    AUTH: 'shopAuth',
    PRODUCTS: 'shopProducts',
    ORDERS: 'shopOrders',
    LANG: 'shopLang'
};

// ===== INITIALIZATION =====
function initializeData() {
    // Initialize sample products if none exist
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        const sampleProducts = [
            { 
                id: Date.now() + 1, 
                name: 'Organic Apples', 
                price: 299, 
                stock: 45, 
                image: 'data:image/jpeg;base64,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' 
            },
            { 
                id: Date.now() + 2, 
                name: 'Farm Fresh Eggs', 
                price: 180, 
                stock: 24, 
                image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop' 
            },
            { 
                id: Date.now() + 3, 
                name: 'Artisan Bread', 
                price: 120, 
                stock: 12, 
                image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=400&fit=crop' 
            },
            { 
                id: Date.now() + 4, 
                name: 'Fresh Milk', 
                price: 80, 
                stock: 30, 
                image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop' 
            }
        ];
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(sampleProducts));
    }
    
    // Initialize sample orders if none exist
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
        const sampleOrders = [
            {
                id: Date.now() + 100,
                customer: 'Rahul Sharma',
                items: [
                    { productId: Date.now() + 1, productName: 'Organic Apples', quantity: 2, price: 299 },
                    { productId: Date.now() + 4, productName: 'Fresh Milk', quantity: 1, price: 80 }
                ],
                total: 678,
                status: 'pending',
                date: new Date().toLocaleDateString(),
                phone: '9876543210'
            },
            {
                id: Date.now() + 101,
                customer: 'Priya Patel',
                items: [
                    { productId: Date.now() + 2, productName: 'Farm Fresh Eggs', quantity: 1, price: 180 }
                ],
                total: 180,
                status: 'completed',
                date: new Date().toLocaleDateString(),
                phone: '9876543211'
            }
        ];
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(sampleOrders));
    }
}

// ===== HELPER FUNCTIONS =====
const getProducts = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
const saveProducts = (products) => localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
const getOrders = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
const saveOrders = (orders) => localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));

// ===== TRANSLATIONS =====
const TRANSLATIONS = {
    en: {
        'nav.products': 'Products',
        'nav.orders': 'Orders',
        'nav.storefront': 'Storefront',
        'nav.owner': 'Shop Owner',
        'nav.logout': 'Logout',
        'lang.label': 'Language',
        'products.title': 'Inventory Management',
        'products.addButton': 'Add Product',
        'stats.totalProductsLabel': 'Total Products',
        'stats.lowStockLabel': 'Low Stock Items',
        'orders.title': 'Order Tracking',
        'orders.filter.all': 'All Orders',
        'orders.filter.pending': 'Pending',
        'orders.filter.completed': 'Completed',
        'orders.addButton': 'Add Order',
        'orders.customerLabel': 'Customer Name',
        'orders.phoneLabel': 'Phone Number',
        'orders.productLabel': 'Select Product',
        'orders.quantityLabel': 'Quantity',
        'orders.addItem': 'Add Item',
        'orders.removeItem': 'Remove',
        'orders.total': 'Total Amount',
        'orders.placeOrder': 'Place Order',
        'orders.edit': 'Edit Order',
        'orders.update': 'Update Order',
        'orders.customerPlaceholder': 'Enter customer name',
        'orders.phonePlaceholder': 'Enter phone number',
        'storefront.title': 'Store Preview',
        'storefront.previewNote': 'This is how customers see your store',
        'storefront.name': 'Your Local Shop',
        'storefront.tagline': 'Fresh products everyday',
        'storefront.noProductsTitle': 'No Products Available',
        'storefront.noProductsDesc': 'Add products from the Products tab to see them here',
        'storefront.orderWhatsApp': 'Order on WhatsApp',
        'empty.noProductsTitle': 'No Products Yet',
        'empty.noProductsDesc': 'Click "Add Product" to start listing items',
        'empty.noOrdersTitle': 'No Orders Found',
        'empty.noOrdersDesc': 'Orders will appear here when customers place them',
        'order.pending': '⏳ Pending',
        'order.completed': '✓ Completed',
        'order.action.complete': 'Complete',
        'order.action.setPending': 'Set Pending',
        'order.totalLabel': 'Total',
        'order.phoneLabel': 'Phone',
        'order.items': 'Items',
        'product.stock': 'Stock: {stock}',
        'product.edit': 'Edit',
        'product.delete': 'Delete',
        'products.modal.addTitle': 'Add New Product',
        'products.modal.editTitle': 'Edit Product',
        'form.label.name': 'Product Name',
        'form.label.price': 'Price (₹)',
        'form.label.stock': 'Stock Quantity',
        'form.label.image': 'Image URL',
        'form.placeholder.name': 'e.g., Organic Apples',
        'form.placeholder.price': '0',
        'form.placeholder.stock': '10',
        'form.placeholder.image': 'https://example.com/image.jpg',
        'form.button.cancel': 'Cancel',
        'form.button.save': 'Save Product',
        'login.tagline': 'Your Digital Storefront',
        'login.username_placeholder': 'Shop ID / Email',
        'login.password_placeholder': 'Password',
        'login.access': 'Access Dashboard',
        'login.demo': 'Demo: Use any credentials to login'
    },
    hi: {
        'nav.products': 'उत्पाद',
        'nav.orders': 'ऑर्डर',
        'nav.storefront': 'दुकान',
        'nav.owner': 'दुकानदार',
        'nav.logout': 'लॉगआउट',
        'lang.label': 'भाषा',
        'products.title': 'इन्वेंटरी प्रबंधन',
        'products.addButton': 'उत्पाद जोड़ें',
        'stats.totalProductsLabel': 'कुल उत्पाद',
        'stats.lowStockLabel': 'कम स्टॉक आइटम',
        'orders.title': 'ऑर्डर ट्रैकिंग',
        'orders.filter.all': 'सभी ऑर्डर',
        'orders.filter.pending': 'लंबित',
        'orders.filter.completed': 'पूरा हुआ',
        'orders.addButton': 'ऑर्डर जोड़ें',
        'orders.customerLabel': 'ग्राहक का नाम',
        'orders.phoneLabel': 'फोन नंबर',
        'orders.productLabel': 'उत्पाद चुनें',
        'orders.quantityLabel': 'मात्रा',
        'orders.addItem': 'आइटम जोड़ें',
        'orders.removeItem': 'हटाएँ',
        'orders.total': 'कुल राशि',
        'orders.placeOrder': 'ऑर्डर करें',
        'orders.edit': 'ऑर्डर संपादित करें',
        'orders.update': 'ऑर्डर अपडेट करें',
        'orders.customerPlaceholder': 'ग्राहक का नाम दर्ज करें',
        'orders.phonePlaceholder': 'फोन नंबर दर्ज करें',
        'storefront.title': 'दुकान पूर्वावलोकन',
        'storefront.previewNote': 'ग्राहक आपकी दुकान को ऐसे देखते हैं',
        'storefront.name': 'आपकी लोकल दुकान',
        'storefront.tagline': 'ताज़ा उत्पाद हर दिन',
        'storefront.noProductsTitle': 'कोई उत्पाद उपलब्ध नहीं',
        'storefront.noProductsDesc': 'उत्पाद जोड़ने के लिए Products टैब का उपयोग करें',
        'storefront.orderWhatsApp': 'WhatsApp पर ऑर्डर करें',
        'empty.noProductsTitle': 'कोई उत्पाद नहीं',
        'empty.noProductsDesc': 'लिस्टिंग शुरू करने के लिए "उत्पाद जोड़ें" पर क्लिक करें',
        'empty.noOrdersTitle': 'कोई ऑर्डर नहीं मिला',
        'empty.noOrdersDesc': 'ग्राहक के ऑर्डर यहाँ दिखाई देंगे',
        'order.pending': '⏳ लंबित',
        'order.completed': '✓ पूरा हुआ',
        'order.action.complete': 'पूर्ण करें',
        'order.action.setPending': 'लंबित करें',
        'order.totalLabel': 'कुल',
        'order.phoneLabel': 'फोन',
        'order.items': 'आइटम',
        'product.stock': 'स्टॉक: {stock}',
        'product.edit': 'संपादित करें',
        'product.delete': 'हटाएँ',
        'products.modal.addTitle': 'नया उत्पाद जोड़ें',
        'products.modal.editTitle': 'उत्पाद संपादित करें',
        'form.label.name': 'उत्पाद का नाम',
        'form.label.price': 'कीमत (₹)',
        'form.label.stock': 'स्टॉक मात्रा',
        'form.label.image': 'इमेज URL',
        'form.placeholder.name': 'उदा., ऑर्गेनिक एप्पल्स',
        'form.placeholder.price': '0',
        'form.placeholder.stock': '10',
        'form.placeholder.image': 'https://example.com/image.jpg',
        'form.button.cancel': 'रद्द करें',
        'form.button.save': 'उत्पाद सहेजें',
        'login.tagline': 'आपका डिजिटल स्टोरफ़्रंट',
        'login.username_placeholder': 'दुकान आईडी / ईमेल',
        'login.password_placeholder': 'पासवर्ड',
        'login.access': 'डैशबोर्ड पर जाएँ',
        'login.demo': 'डेमो: लॉगिन के लिए कोई भी क्रेडेंशियल इस्तेमाल करें'
    },
    mr: {
        'nav.products': 'उत्पाद',
        'nav.orders': 'ऑर्डर',
        'nav.storefront': 'दुकान',
        'nav.owner': 'दुकानदार',
        'nav.logout': 'लॉगआऊट',
        'lang.label': 'भाषा',
        'products.title': 'इन्व्हेंटरी व्यवस्थापन',
        'products.addButton': 'उत्पाद जोडा',
        'stats.totalProductsLabel': 'एकूण उत्पादने',
        'stats.lowStockLabel': 'कमी स्टॉक आयटम',
        'orders.title': 'ऑर्डर ट्रॅकिंग',
        'orders.filter.all': 'सर्व ऑर्डर्स',
        'orders.filter.pending': 'प्रतीक्षा',
        'orders.filter.completed': 'पूर्ण',
        'orders.addButton': 'ऑर्डर जोडा',
        'orders.customerLabel': 'ग्राहकाचे नाव',
        'orders.phoneLabel': 'फोन नंबर',
        'orders.productLabel': 'उत्पाद निवडा',
        'orders.quantityLabel': 'प्रमाण',
        'orders.addItem': 'आयटम जोडा',
        'orders.removeItem': 'काढा',
        'orders.total': 'एकूण रक्कम',
        'orders.placeOrder': 'ऑर्डर करा',
        'orders.edit': 'ऑर्डर संपादित करा',
        'orders.update': 'ऑर्डर अपडेट करा',
        'orders.customerPlaceholder': 'ग्राहकाचे नाव प्रविष्ट करा',
        'orders.phonePlaceholder': 'फोन नंबर प्रविष्ट करा',
        'storefront.title': 'दुकान पूर्वावलोकन',
        'storefront.previewNote': 'ग्राहक तुमची दुकान अशा प्रकारे पाहतात',
        'storefront.name': 'तुझे लोकल शॉप',
        'storefront.tagline': 'ताजे उत्पादन दररोज',
        'storefront.noProductsTitle': 'कोणतीही उत्पादने उपलब्ध नाहीत',
        'storefront.noProductsDesc': 'येथे पाहण्यासाठी Products टॅबमधून उत्पादने जोडा',
        'storefront.orderWhatsApp': 'WhatsApp वर ऑर्डर करा',
        'empty.noProductsTitle': 'कोणतीही उत्पादने नाहीत',
        'empty.noProductsDesc': 'लिस्टिंग सुरू करण्यासाठी "उत्पाद जोडा" क्लिक करा',
        'empty.noOrdersTitle': 'ऑर्डर सापडले नाहीत',
        'empty.noOrdersDesc': 'ग्राहक ऑर्डर येथे दिसतील',
        'order.pending': '⏳ प्रतीक्षा',
        'order.completed': '✓ पूर्ण',
        'order.action.complete': 'पूर्ण करा',
        'order.action.setPending': 'प्रतीक्षा करा',
        'order.totalLabel': 'एकूण',
        'order.phoneLabel': 'फोन',
        'order.items': 'आयटम',
        'product.stock': 'स्टॉक: {stock}',
        'product.edit': 'संपादित करा',
        'product.delete': 'हटवा',
        'products.modal.addTitle': 'नवीन उत्पाद जोडा',
        'products.modal.editTitle': 'उत्पाद संपादित करा',
        'form.label.name': 'उत्पादनाचे नाव',
        'form.label.price': 'किंमत (₹)',
        'form.label.stock': 'स्टॉक प्रमाण',
        'form.label.image': 'इमेज URL',
        'form.placeholder.name': 'उदा., ऑर्गेनिक ऍपल्स',
        'form.placeholder.price': '0',
        'form.placeholder.stock': '10',
        'form.placeholder.image': 'https://example.com/image.jpg',
        'form.button.cancel': 'रद्द करा',
        'form.button.save': 'उत्पाद जतन करा',
        'login.tagline': 'तुझे डिजिटल स्टोअरफ्रंट',
        'login.username_placeholder': 'दुकान आयडी / ईमेल',
        'login.password_placeholder': 'पासवर्ड',
        'login.access': 'डॅशबोर्ड प्रवेश करा',
        'login.demo': 'डेमो: लॉगिनसाठी कोणतीही क्रेडेन्शियल वापरा'
    }
};

const getLanguage = () => localStorage.getItem(STORAGE_KEYS.LANG) || 'en';
const setLanguage = (lang) => {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
    applyTranslations();
    // Re-render dynamic content to reflect translations
    if (document.querySelector('.dashboard-page')) {
        renderProducts();
        renderOrders(getCurrentOrderFilter());
        renderStorefront();
        updateModalTitle();
    }
};

const getCurrentOrderFilter = () => {
    const activeFilter = document.querySelector('.filter-btn.active');
    return activeFilter ? activeFilter.dataset.filter : 'all';
};

const t = (key, vars = {}) => {
    const lang = getLanguage();
    const str = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || (TRANSLATIONS.en && TRANSLATIONS.en[key]) || key;
    return str.replace(/\{(\w+)\}/g, (_, v) => vars[v] !== undefined ? vars[v] : `{${v}}`);
};

function applyTranslations() {
    // Elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const txt = t(key);
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
            if (el.placeholder !== undefined) {
                el.placeholder = txt;
            }
        } else {
            el.textContent = txt;
        }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // Update select elements
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = getLanguage();
    
    const langSelectLogin = document.getElementById('langSelectLogin');
    if (langSelectLogin) langSelectLogin.value = getLanguage();
}

function updateModalTitle() {
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        const productId = document.getElementById('productId')?.value;
        modalTitle.textContent = productId ? t('products.modal.editTitle') : t('products.modal.addTitle');
    }
}

// ===== AUTHENTICATION =====
function checkAuth() {
    if (localStorage.getItem(STORAGE_KEYS.AUTH) !== 'true') {
        window.location.replace('index.html');
    }
}

// ===== DASHBOARD FUNCTIONS =====
function updateStats() {
    const products = getProducts();
    const totalProducts = products.length;
    const lowStock = products.filter(p => p.stock < 10).length;
    
    const totalEl = document.getElementById('totalProducts');
    const lowStockEl = document.getElementById('lowStock');
    
    if (totalEl) totalEl.textContent = totalProducts;
    if (lowStockEl) lowStockEl.textContent = lowStock;
}

function renderProducts() {
    const container = document.getElementById('productGrid');
    if (!container) return;
    
    const products = getProducts();
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px; background: white; border-radius: 24px; grid-column: 1/-1;">
                <i class="fas fa-box-open" style="font-size: 48px; color: #b45f3a; margin-bottom: 16px;"></i>
                <h3 style="margin-bottom: 8px;">${t('empty.noProductsTitle')}</h3>
                <p style="color: #666;">${t('empty.noProductsDesc')}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = products.map(product => {
        let stockClass = '';
        if (product.stock === 0) stockClass = 'empty';
        else if (product.stock < 10) stockClass = 'low';
        
        return `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image || 'data:image/jpeg;base64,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'}" 
                     alt="${product.name}" 
                     class="product-image"
                     onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop'">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <div class="product-price">₹${product.price.toFixed(2)}</div>
                    <span class="product-stock ${stockClass}">
                        <i class="fas fa-cubes"></i> ${t('product.stock', { stock: product.stock })}
                    </span>
                    <div class="card-actions">
                         <button class="edit-btn" onclick="editProduct(${product.id})">
                            <i class="fas fa-edit"></i> ${t('product.edit')}
                        </button>
                        <button class="delete-btn" onclick="deleteProduct(${product.id})">
                            <i class="fas fa-trash"></i> ${t('product.delete')}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    updateStats();
}

// Order Management Variables
let currentOrderItems = [];
let editingOrderId = null;

function renderOrders(filter = 'all') {
    const container = document.getElementById('orderList');
    if (!container) return;
    
    let orders = getOrders();
    
    if (filter !== 'all') {
        orders = orders.filter(o => o.status === filter);
    }
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px; background: white; border-radius: 24px;">
                <i class="fas fa-clipboard-list" style="font-size: 48px; color: #b45f3a; margin-bottom: 16px;"></i>
                <h3 style="margin-bottom: 8px;">${t('empty.noOrdersTitle')}</h3>
                <p style="color: #666;">${t('empty.noOrdersDesc')}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = orders.map(order => `
        <div class="order-card" data-id="${order.id}">
            <div class="order-info">
                <h4><i class="fas fa-user"></i> ${order.customer}</h4>
                <div class="order-phone">
                    <i class="fas fa-phone"></i> ${order.phone || 'N/A'}
                </div>
                <div class="order-items">
                    <strong>${t('order.items')}:</strong> ${order.items.map(item => 
                        `${item.quantity}× ${item.productName} (₹${item.price})`
                    ).join(' • ')}
                </div>
                <div class="order-total">
                    ${t('order.totalLabel')}: ₹${order.total} • ${order.date}
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 16px;">
                <span class="order-status ${order.status}">
                    ${order.status === 'pending' ? t('order.pending') : t('order.completed')}
                </span>
                <div class="card-actions">
                    <button class="edit-btn" onclick="editOrder(${order.id})">
                        <i class="fas fa-edit"></i> ${t('product.edit')}
                    </button>
                    ${order.status === 'pending' ? 
                        `<button class="edit-btn" onclick="toggleOrderStatus(${order.id})">
                            <i class="fas fa-check"></i> ${t('order.action.complete')}
                        </button>` : 
                        `<button class="edit-btn" onclick="toggleOrderStatus(${order.id})">
                            <i class="fas fa-undo"></i> ${t('order.action.setPending')}
                        </button>`
                    }
                    <button class="delete-btn" onclick="deleteOrder(${order.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderStorefront() {
    const container = document.getElementById('storefrontGrid');
    if (!container) return;
    
    const products = getProducts();
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px; background: white; border-radius: 24px; grid-column: 1/-1;">
                <i class="fas fa-store-alt" style="font-size: 48px; color: #b45f3a; margin-bottom: 16px;"></i>
                <h3 style="margin-bottom: 8px;">${t('storefront.noProductsTitle')}</h3>
                <p style="color: #666;">${t('storefront.noProductsDesc')}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="store-card">
            <img src="${product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop'}" 
                 alt="${product.name}"
                 onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop'">
            <h4>${product.name}</h4>
            <div class="store-price">₹${product.price}</div>
            <button class="whatsapp-btn" onclick="openWhatsApp('${product.name}', ${product.price})">
                <i class="fab fa-whatsapp"></i>
                ${t('storefront.orderWhatsApp')}
            </button>
        </div>
    `).join('');
}

// ===== PRODUCT CRUD OPERATIONS =====
function editProduct(id) {
    const products = getProducts();
    const product = products.find(p => p.id == id);
    
    if (!product) return;
    
    document.getElementById('modalTitle').textContent = t('products.modal.editTitle');
    document.getElementById('productId').value = product.id;
    document.getElementById('prodName').value = product.name;
    document.getElementById('prodPrice').value = product.price;
    document.getElementById('prodStock').value = product.stock;
    document.getElementById('prodImage').value = product.image || '';
    
    document.getElementById('productModal').classList.add('show');
}

function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    let products = getProducts();
    products = products.filter(p => p.id != id);
    saveProducts(products);
    
    renderProducts();
    renderStorefront();
}

function saveProduct() {
    const id = document.getElementById('productId').value;
    const name = document.getElementById('prodName').value.trim();
    const price = parseFloat(document.getElementById('prodPrice').value);
    const stock = parseInt(document.getElementById('prodStock').value);
    let image = document.getElementById('prodImage').value.trim();
    
    if (!name || isNaN(price) || isNaN(stock)) {
        alert('Please fill all required fields');
        return;
    }
    
    if (!image) {
        image = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop';
    }
    
    let products = getProducts();
    
    if (id) {
        // Update existing product
        products = products.map(p => 
            p.id == id ? { ...p, name, price, stock, image } : p
        );
    } else {
        // Add new product
        const newProduct = {
            id: Date.now(),
            name,
            price,
            stock,
            image
        };
        products.push(newProduct);
    }
    
    saveProducts(products);
    
    // Close modal and refresh
    document.getElementById('productModal').classList.remove('show');
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    
    renderProducts();
    renderStorefront();
}

// ===== ORDER MANAGEMENT =====
function showOrderModal() {
    currentOrderItems = [];
    editingOrderId = null;
    renderOrderForm();
    document.getElementById('orderModal').classList.add('show');
}

function renderOrderForm() {
    const container = document.getElementById('orderItemsContainer');
    const products = getProducts();
    const orderTotal = currentOrderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let itemsHtml = '';
    currentOrderItems.forEach((item, index) => {
        itemsHtml += `
            <div class="order-item-row">
                <select class="order-product-select" onchange="updateOrderItem(${index}, this.value, document.getElementById('order-qty-${index}').value)">
                    <option value="">${t('orders.productLabel')}</option>
                    ${products.map(p => `<option value="${p.id}" ${p.id == item.productId ? 'selected' : ''}>${p.name} - ₹${p.price} (Stock: ${p.stock})</option>`).join('')}
                </select>
                <input type="number" id="order-qty-${index}" class="order-qty-input" min="1" value="${item.quantity}" onchange="updateOrderItem(${index}, document.getElementById('order-product-${index}').value, this.value)">
                <span class="order-item-total">₹${item.price * item.quantity}</span>
                <button class="btn-secondary" onclick="removeOrderItem(${index})">${t('orders.removeItem')}</button>
            </div>
        `;
    });
    
    container.innerHTML = itemsHtml || '<p>No items added</p>';
    document.getElementById('orderTotalDisplay').textContent = `₹${orderTotal}`;
}

function addOrderItem() {
    currentOrderItems.push({
        productId: '',
        productName: '',
        quantity: 1,
        price: 0
    });
    renderOrderForm();
}

function updateOrderItem(index, productId, quantity) {
    const products = getProducts();
    const product = products.find(p => p.id == productId);
    
    if (product) {
        currentOrderItems[index] = {
            productId: product.id,
            productName: product.name,
            quantity: parseInt(quantity) || 1,
            price: product.price
        };
    } else {
        currentOrderItems[index] = {
            productId: '',
            productName: '',
            quantity: 1,
            price: 0
        };
    }
    renderOrderForm();
}

function removeOrderItem(index) {
    currentOrderItems.splice(index, 1);
    renderOrderForm();
}

function saveOrder() {
    const customerName = document.getElementById('orderCustomer').value.trim();
    const phoneNumber = document.getElementById('orderPhone').value.trim();
    
    if (!customerName || !phoneNumber) {
        alert('Please enter customer name and phone number');
        return;
    }
    
    if (currentOrderItems.length === 0) {
        alert('Please add at least one item to the order');
        return;
    }
    
    // Validate all items have products selected
    for (let item of currentOrderItems) {
        if (!item.productId) {
            alert('Please select a product for all items');
            return;
        }
    }
    
    const total = currentOrderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let orders = getOrders();
    
    if (editingOrderId) {
        // Update existing order
        orders = orders.map(o => 
            o.id == editingOrderId ? {
                ...o,
                customer: customerName,
                phone: phoneNumber,
                items: currentOrderItems,
                total: total,
                date: new Date().toLocaleDateString()
            } : o
        );
    } else {
        // Add new order
        const newOrder = {
            id: Date.now(),
            customer: customerName,
            phone: phoneNumber,
            items: currentOrderItems,
            total: total,
            status: 'pending',
            date: new Date().toLocaleDateString()
        };
        orders.push(newOrder);
        
        // Update stock
        let products = getProducts();
        currentOrderItems.forEach(item => {
            products = products.map(p => 
                p.id == item.productId ? { ...p, stock: p.stock - item.quantity } : p
            );
        });
        saveProducts(products);
    }
    
    saveOrders(orders);
    
    // Close modal and refresh
    document.getElementById('orderModal').classList.remove('show');
    document.getElementById('orderForm').reset();
    currentOrderItems = [];
    editingOrderId = null;
    
    renderOrders(getCurrentOrderFilter());
    renderProducts();
    renderStorefront();
}

function editOrder(id) {
    const orders = getOrders();
    const order = orders.find(o => o.id == id);
    
    if (!order) return;
    
    editingOrderId = id;
    document.getElementById('orderCustomer').value = order.customer;
    document.getElementById('orderPhone').value = order.phone || '';
    currentOrderItems = [...order.items];
    
    document.getElementById('orderModalTitle').textContent = t('orders.edit');
    document.getElementById('orderModal').classList.add('show');
    renderOrderForm();
}

function toggleOrderStatus(id) {
    let orders = getOrders();
    orders = orders.map(o => 
        o.id == id ? { ...o, status: o.status === 'pending' ? 'completed' : 'pending' } : o
    );
    saveOrders(orders);
    
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    renderOrders(activeFilter);
}

function deleteOrder(id) {
    if (!confirm('Delete this order?')) return;
    
    let orders = getOrders().filter(o => o.id != id);
    saveOrders(orders);
    
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    renderOrders(activeFilter);
}

// ===== WHATSAPP INTEGRATION =====
function openWhatsApp(productName, price) {
    const phoneNumber = '7000824837'; // Replace with your actual WhatsApp number
    const message = `Hello! I'm interested in ordering *${productName}* (₹${price}). Please provide more details.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// ===== PAGE INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    
    // Check if we're on login page or dashboard page
    const isLoginPage = document.querySelector('.login-page') !== null;
    const isDashboardPage = document.querySelector('.dashboard-page') !== null;
    
    // Apply translations early
    applyTranslations();
    
    // Login page handlers
    if (isLoginPage) {
        // Language selector on login page
        const langSelectLogin = document.getElementById('langSelectLogin');
        if (langSelectLogin) {
            langSelectLogin.value = getLanguage();
            langSelectLogin.addEventListener('change', (e) => {
                setLanguage(e.target.value);
            });
        }
        
        // Login button handler
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const username = document.getElementById('username').value.trim();
                const password = document.getElementById('password').value.trim();
                
                if (username && password) {
                    localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
                    window.location.href = 'dashboard.html';
                } else {
                    alert(t('login.demo'));
                }
            });
        }
        
        // Handle Enter key on login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('loginBtn').click();
                }
            });
        }
    }
    
    // Dashboard page handlers
    if (isDashboardPage) {
        checkAuth();
        
        // Tab navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');
                
                document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
                const tabId = item.dataset.tab;
                document.getElementById(tabId).classList.add('active');
                
                // Refresh content based on tab
                if (tabId === 'products') {
                    renderProducts();
                } else if (tabId === 'orders') {
                    renderOrders('all');
                } else if (tabId === 'storefront') {
                    renderStorefront();
                }
            });
        });
        
        // Add product button
        const addProductBtn = document.getElementById('addProductBtn');
        if (addProductBtn) {
            addProductBtn.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('modalTitle').textContent = t('products.modal.addTitle');
                document.getElementById('productId').value = '';
                document.getElementById('productForm').reset();
                document.getElementById('productModal').classList.add('show');
            });
        }
        
        // Add order button
        const addOrderBtn = document.getElementById('addOrderBtn');
        if (addOrderBtn) {
            addOrderBtn.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('orderModalTitle').textContent = t('orders.placeOrder');
                document.getElementById('orderForm').reset();
                currentOrderItems = [];
                editingOrderId = null;
                renderOrderForm();
                document.getElementById('orderModal').classList.add('show');
            });
        }
        
        // Save order button
        const saveOrderBtn = document.getElementById('saveOrderBtn');
        if (saveOrderBtn) {
            saveOrderBtn.addEventListener('click', (e) => {
                e.preventDefault();
                saveOrder();
            });
        }
        
        // Add item to order button
        const addOrderItemBtn = document.getElementById('addOrderItemBtn');
        if (addOrderItemBtn) {
            addOrderItemBtn.addEventListener('click', (e) => {
                e.preventDefault();
                addOrderItem();
            });
        }
        
        // Language selector on dashboard
        const langSelect = document.getElementById('langSelect');
        if (langSelect) {
            langSelect.value = getLanguage();
            langSelect.addEventListener('change', (e) => {
                setLanguage(e.target.value);
            });
        }
        
        // Save product button
        const saveProductBtn = document.getElementById('saveProductBtn');
        if (saveProductBtn) {
            saveProductBtn.addEventListener('click', (e) => {
                e.preventDefault();
                saveProduct();
            });
        }
        
        // Close modal buttons
        document.querySelectorAll('.close-modal, .close-modal-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('productModal').classList.remove('show');
                document.getElementById('orderModal').classList.remove('show');
            });
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            const productModal = document.getElementById('productModal');
            const orderModal = document.getElementById('orderModal');
            if (e.target === productModal) {
                productModal.classList.remove('show');
            }
            if (e.target === orderModal) {
                orderModal.classList.remove('show');
            }
        });
        
        // Order filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderOrders(btn.dataset.filter);
            });
        });
        
        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem(STORAGE_KEYS.AUTH);
                window.location.href = 'index.html';
            });
        }
        
        // Initial renders
        renderProducts();
        renderOrders('all');
        renderStorefront();
    }
});

// Make functions global for onclick handlers
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.toggleOrderStatus = toggleOrderStatus;
window.deleteOrder = deleteOrder;
window.openWhatsApp = openWhatsApp;
window.saveProduct = saveProduct;
window.editOrder = editOrder;
window.addOrderItem = addOrderItem;
window.updateOrderItem = updateOrderItem;
window.removeOrderItem = removeOrderItem;
window.saveOrder = saveOrder;