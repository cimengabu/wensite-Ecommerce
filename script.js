// Data produk
const products = [
    {
        id: 1,
        name: "Smartphone XYZ Pro",
        price: 4999000,
        originalPrice: 5999000,
        discount: 17,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "electronics",
        rating: 4.5,
        sold: 124,
        isFlashSale: true,
        stock: 15
    },
    {
        id: 2,
        name: "Headphone Wireless Premium",
        price: 899000,
        originalPrice: 1299000,
        discount: 31,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "electronics",
        rating: 4.7,
        sold: 89,
        isFlashSale: true,
        stock: 8
    },
    {
        id: 3,
        name: "Sepatu Olahraga Nike",
        price: 799000,
        originalPrice: 999000,
        discount: 20,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "sports",
        rating: 4.3,
        sold: 156,
        isFlashSale: false,
        stock: 25
    },
    {
        id: 4,
        name: "Blender Multifungsi",
        price: 450000,
        originalPrice: 650000,
        discount: 31,
        image: "blender.webp",
        category: "home",
        rating: 4.2,
        sold: 67,
        isFlashSale: true,
        stock: 12
    },
    {
        id: 5,
        name: "Kemeja Casual Pria",
        price: 249000,
        originalPrice: 349000,
        discount: 29,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "fashion",
        rating: 4.0,
        sold: 234,
        isFlashSale: false,
        stock: 45
    },
    {
        id: 6,
        name: "Lipstik Matte Premium",
        price: 149000,
        originalPrice: 199000,
        discount: 25,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "beauty",
        rating: 4.8,
        sold: 312,
        isFlashSale: true,
        stock: 18
    },
    {
        id: 7,
        name: "Laptop Gaming RTX 3060",
        price: 14999000,
        originalPrice: 17999000,
        discount: 17,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "electronics",
        rating: 4.9,
        sold: 45,
        isFlashSale: true,
        stock: 5
    },
    {
        id: 8,
        name: "Set Alat Makeup Lengkap",
        price: 299000,
        originalPrice: 499000,
        discount: 40,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "beauty",
        rating: 4.4,
        sold: 178,
        isFlashSale: false,
        stock: 32
    },
    {
        id: 9,
        name: "Panci Set Stainless Steel",
        price: 399000,
        originalPrice: 599000,
        discount: 33,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "home",
        rating: 4.6,
        sold: 92,
        isFlashSale: true,
        stock: 20
    },
    {
        id: 10,
        name: "Baju Renang Wanita",
        price: 199000,
        originalPrice: 299000,
        discount: 33,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        category: "sports",
        rating: 4.1,
        sold: 124,
        isFlashSale: false,
        stock: 28
    }
];

// State aplikasi
let state = {
    cart: JSON.parse(localStorage.getItem('letsShopCart')) || [],
    favorites: JSON.parse(localStorage.getItem('letsShopFavorites')) || [],
    history: JSON.parse(localStorage.getItem('letsShopHistory')) || [],
    ratings: JSON.parse(localStorage.getItem('letsShopRatings')) || [],
    currentProductRating: null,
    currentReceipt: null
};

// Format mata uang
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
};

// Tampilkan notifikasi
const showNotification = (message, type = 'success') => {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    const notificationIcon = document.getElementById('notification-icon');
    
    notificationText.textContent = message;
    notification.className = `notification ${type}`;
    
    if (type === 'success') {
        notificationIcon.className = 'fas fa-check-circle';
    } else if (type === 'error') {
        notificationIcon.className = 'fas fa-exclamation-circle';
    } else {
        notificationIcon.className = 'fas fa-info-circle';
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
};

// Render produk
const renderProducts = (productsArray, containerId, showFavoriteBtn = true) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    productsArray.forEach(product => {
        const isFavorite = state.favorites.some(fav => fav.id === product.id);
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.id = product.id;
        
        productCard.innerHTML = `
            ${product.isFlashSale ? '<span class="product-badge flash">FLASH SALE</span>' : ''}
            ${product.discount > 0 ? `<span class="product-badge">-${product.discount}%</span>` : ''}
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                    ${product.originalPrice > product.price ? 
                        `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` : ''}
                </div>
                <div class="product-meta">
                    <div class="product-rating">
                        <div class="stars">
                            ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                        </div>
                        <span class="rating-value">${product.rating}</span>
                    </div>
                    <span class="product-sold">Terjual ${product.sold}</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Tambah
                    </button>
                    ${showFavoriteBtn ? `
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${product.id})">
                        <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    ` : ''}
                </div>
            </div>
        `;
        
        container.appendChild(productCard);
    });
};

// Render flash sale
const renderFlashSale = () => {
    const flashSaleProducts = products.filter(p => p.isFlashSale);
    renderProducts(flashSaleProducts, 'flash-sale-grid');
};

// Render semua produk
const renderAllProducts = () => {
    renderProducts(products, 'product-grid');
};

// Render produk promo
const renderPromoProducts = () => {
    const promoProducts = products.filter(p => p.discount >= 25);
    renderProducts(promoProducts, 'promo-grid');
};

// Render produk favorit
const renderFavorites = () => {
    const favoriteProducts = products.filter(p => 
        state.favorites.some(fav => fav.id === p.id)
    );
    
    const container = document.getElementById('favorite');
    const emptyState = document.getElementById('empty-favorite');
    const grid = document.getElementById('favorite-grid');
    
    if (favoriteProducts.length === 0) {
        emptyState.classList.remove('hidden');
        grid.innerHTML = '';
    } else {
        emptyState.classList.add('hidden');
        renderProducts(favoriteProducts, 'favorite-grid');
    }
};

// Tambah ke keranjang
const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            showNotification('Stok produk habis', 'error');
            return;
        }
    } else {
        if (product.stock > 0) {
            state.cart.push({
                id: productId,
                quantity: 1,
                name: product.name,
                price: product.price,
                image: product.image
            });
        } else {
            showNotification('Stok produk habis', 'error');
            return;
        }
    }
    
    saveState();
    updateCartUI();
    showNotification('Produk ditambahkan ke keranjang');
};

// Toggle favorit
const toggleFavorite = (productId) => {
    const index = state.favorites.findIndex(fav => fav.id === productId);
    
    if (index === -1) {
        state.favorites.push({ id: productId });
        showNotification('Ditambahkan ke favorit');
    } else {
        state.favorites.splice(index, 1);
        showNotification('Dihapus dari favorit');
    }
    
    saveState();
    updateFavoritesUI();
};

// Update UI favorit
const updateFavoritesUI = () => {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(btn => {
        const productId = parseInt(btn.closest('.product-card').dataset.id);
        const isFavorite = state.favorites.some(fav => fav.id === productId);
        
        const icon = btn.querySelector('i');
        if (isFavorite) {
            btn.classList.add('active');
            icon.className = 'fas fa-heart';
        } else {
            btn.classList.remove('active');
            icon.className = 'far fa-heart';
        }
    });
    
    renderFavorites();
};

// Update UI keranjang
const updateCartUI = () => {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const subtotal = document.getElementById('subtotal');
    const total = document.getElementById('total');
    const shipping = document.getElementById('shipping');
    const discount = document.getElementById('discount');
    
    // Update jumlah item di badge
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update daftar item
    if (state.cart.length === 0) {
        emptyCart.classList.remove('hidden');
        cartItems.innerHTML = '';
    } else {
        emptyCart.classList.add('hidden');
        cartItems.innerHTML = '';
        
        state.cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-header">
                        <h3 class="cart-item-name">${item.name}</h3>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <div class="cart-item-price">${formatCurrency(item.price)}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" ${item.quantity <= 1 ? 'disabled' : ''}>
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)" ${item.quantity >= (product?.stock || 10) ? 'disabled' : ''}>
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <span class="item-total">${formatCurrency(item.price * item.quantity)}</span>
                    </div>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
    }
    
    // Update total
    const subtotalAmount = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingAmount = subtotalAmount > 200000 ? 0 : 10000;
    const discountAmount = subtotalAmount > 500000 ? subtotalAmount * 0.1 : 0;
    const totalAmount = subtotalAmount + shippingAmount - discountAmount;
    
    subtotal.textContent = formatCurrency(subtotalAmount);
    shipping.textContent = formatCurrency(shippingAmount);
    discount.textContent = formatCurrency(discountAmount);
    total.textContent = formatCurrency(totalAmount);
};

// Hapus dari keranjang
const removeFromCart = (productId) => {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveState();
    updateCartUI();
    showNotification('Produk dihapus dari keranjang');
};

// Update quantity
const updateQuantity = (productId, delta) => {
    const item = state.cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (item && product) {
        const newQuantity = item.quantity + delta;
        
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        
        if (newQuantity > product.stock) {
            showNotification(`Stok hanya tersisa ${product.stock} item`, 'error');
            return;
        }
        
        item.quantity = newQuantity;
        saveState();
        updateCartUI();
    }
};

// Simpan state ke localStorage
const saveState = () => {
    localStorage.setItem('letsShopCart', JSON.stringify(state.cart));
    localStorage.setItem('letsShopFavorites', JSON.stringify(state.favorites));
    localStorage.setItem('letsShopHistory', JSON.stringify(state.history));
    localStorage.setItem('letsShopRatings', JSON.stringify(state.ratings));
};

// Navigation
const setupNavigation = () => {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = item.dataset.page;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Show selected page
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === pageId) {
                    page.classList.add('active');
                }
            });
            
            // Update konten berdasarkan halaman
            if (pageId === 'home') {
                renderFlashSale();
                renderAllProducts();
            } else if (pageId === 'favorite') {
                renderFavorites();
            } else if (pageId === 'promo') {
                renderPromoProducts();
            } else if (pageId === 'cart') {
                updateCartUI();
            } else if (pageId === 'history') {
                renderHistory();
            }
        });
    });
};

// Checkout
const setupCheckout = () => {
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const confirmPaymentBtn = document.getElementById('confirm-payment');
    const closeBtns = document.querySelectorAll('.close');
    
    checkoutBtn.addEventListener('click', () => {
        if (state.cart.length === 0) {
            showNotification('Keranjang kosong', 'error');
            return;
        }
        
        // Update ringkasan pesanan
        const orderItems = document.getElementById('order-items');
        const orderTotal = document.getElementById('order-total');
        
        orderItems.innerHTML = '';
        let total = 0;
        
        state.cart.forEach(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;
            
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <span>${item.name} × ${item.quantity}</span>
                <span>${formatCurrency(subtotal)}</span>
            `;
            orderItems.appendChild(orderItem);
        });
        
        const shipping = total > 200000 ? 0 : 10000;
        const discount = total > 500000 ? total * 0.1 : 0;
        const finalTotal = total + shipping - discount;
        
        orderTotal.textContent = formatCurrency(finalTotal);
        
        // Show modal
        checkoutModal.classList.add('show');
    });
    
    // Payment method selection
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            if (e.target.tagName === 'INPUT') return;
            
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            
            const radio = option.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;
        });
    });
    
    // Konfirmasi pembayaran
    confirmPaymentBtn.addEventListener('click', () => {
        const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
        
        // Tambahkan ke riwayat
        const orderId = 'ORD' + Date.now().toString().slice(-8);
        const orderDate = new Date().toLocaleString('id-ID');
        
        const newOrder = {
            id: orderId,
            date: orderDate,
            items: [...state.cart],
            status: 'completed',
            paymentMethod: selectedPayment,
            total: state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        };
        
        state.history.unshift(newOrder);
        state.cart = [];
        
        saveState();
        updateCartUI();
        
        // Tutup modal
        checkoutModal.classList.remove('show');
        
        // Tampilkan modal bukti pembayaran
        showPaymentProofModal(newOrder);
        
        showNotification('Pembayaran berhasil diproses!');
    });
    
    // Tutup modal
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            checkoutModal.classList.remove('show');
        });
    });
};

// Modal bukti pembayaran (tanpa upload gambar)
const showPaymentProofModal = (order) => {
    const modal = document.getElementById('payment-proof-modal');
    const paymentInfo = document.getElementById('payment-info');
    
    paymentInfo.innerHTML = `
        <div class="info-row">
            <span>Nomor Order:</span>
            <span class="order-id">${order.id}</span>
        </div>
        <div class="info-row">
            <span>Tanggal:</span>
            <span>${order.date}</span>
        </div>
        <div class="info-row">
            <span>Metode Pembayaran:</span>
            <span class="payment-method">${order.paymentMethod.toUpperCase()}</span>
        </div>
        <div class="info-row">
            <span>Total Pembayaran:</span>
            <span class="payment-amount">${formatCurrency(order.total)}</span>
        </div>
    `;
    
    // Setup tombol print
    const printBtn = document.getElementById('print-proof');
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    // Setup tombol share
    const shareBtn = document.getElementById('share-proof');
    if (navigator.share) {
        shareBtn.style.display = 'flex';
        shareBtn.addEventListener('click', async () => {
            try {
                await navigator.share({
                    title: `Bukti Pembayaran ${order.id}`,
                    text: `Saya telah melakukan pembayaran untuk order ${order.id} sebesar ${formatCurrency(order.total)} di LetsShop`,
                    url: window.location.href
                });
            } catch (err) {
                console.log('Error sharing:', err);
            }
        });
    } else {
        shareBtn.style.display = 'none';
    }
    
    // Setup tombol simpan bukti
    const saveBtn = document.getElementById('save-proof');
    saveBtn.addEventListener('click', () => {
        // Simulasi menyimpan bukti pembayaran
        const receiptText = `
            BUKTI PEMBAYARAN LETSSHOP
            ===========================
            Nomor Order: ${order.id}
            Tanggal: ${order.date}
            Metode Pembayaran: ${order.paymentMethod.toUpperCase()}
            Total: ${formatCurrency(order.total)}
            Status: BERHASIL
            
            Terima kasih telah berbelanja di LetsShop!
            Pesanan Anda akan segera diproses.
        `;
        
        const blob = new Blob([receiptText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bukti-pembayaran-${order.id}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification('Bukti pembayaran berhasil disimpan');
    });
    
    // Tampilkan modal
    modal.classList.add('show');
};

// Render riwayat
const renderHistory = () => {
    const container = document.getElementById('history-container');
    const emptyState = document.getElementById('empty-history');
    
    if (state.history.length === 0) {
        emptyState.classList.remove('hidden');
        container.innerHTML = '';
        return;
    }
    
    emptyState.classList.add('hidden');
    container.innerHTML = '';
    
    state.history.forEach(order => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        let productsHTML = '';
        order.items.forEach(item => {
            productsHTML += `
                <div class="history-product">
                    <img src="${item.image}" alt="${item.name}" class="history-product-img">
                    <div class="history-product-details">
                        <h4 class="history-product-name">${item.name}</h4>
                        <div class="history-product-meta">
                            <span>${item.quantity} × ${formatCurrency(item.price)}</span>
                            <span>${formatCurrency(item.price * item.quantity)}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        
        historyItem.innerHTML = `
            <div class="history-header">
                <div class="history-date">
                    <i class="fas fa-calendar-alt"></i>
                    ${order.date}
                </div>
                <span class="history-status status-${order.status}">${order.status === 'completed' ? 'Selesai' : order.status}</span>
            </div>
            <div class="history-products">
                ${productsHTML}
            </div>
            <div class="history-footer">
                <div class="history-total">${formatCurrency(order.total)}</div>
                <div class="history-actions">
                    <button class="rate-btn" onclick="showRatingModal('${order.id}')">
                        <i class="fas fa-star"></i> Rating
                    </button>
                    <button class="receipt-btn" onclick="showReceipt('${order.id}')">
                        <i class="fas fa-receipt"></i> Nota
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(historyItem);
    });
    
    // Setup clear history button
    const clearHistoryBtn = document.getElementById('clear-history');
    clearHistoryBtn.addEventListener('click', () => {
        if (confirm('Apakah Anda yakin ingin menghapus semua riwayat?')) {
            state.history = [];
            saveState();
            renderHistory();
            showNotification('Riwayat berhasil dihapus');
        }
    });
};

// Modal nota
const showReceipt = (orderId) => {
    const order = state.history.find(o => o.id === orderId);
    if (!order) return;
    
    const modal = document.getElementById('receipt-modal');
    const receiptContent = document.getElementById('receipt-content');
    
    let itemsHTML = '';
    order.items.forEach(item => {
        const subtotal = item.price * item.quantity;
        itemsHTML += `
            <div class="receipt-item">
                <div>
                    <div>${item.name}</div>
                    <div>${item.quantity} × ${formatCurrency(item.price)}</div>
                </div>
                <div>${formatCurrency(subtotal)}</div>
            </div>
        `;
    });
    
    receiptContent.innerHTML = `
        <div class="receipt-header">
            <h3>LetsShop</h3>
            <p>Jl. Belanja Online No. 123</p>
            <p>www.letsshop.com</p>
        </div>
        <div class="receipt-info">
            <div class="info-row">
                <span>No. Order:</span>
                <span>${order.id}</span>
            </div>
            <div class="info-row">
                <span>Tanggal:</span>
                <span>${order.date}</span>
            </div>
            <div class="info-row">
                <span>Kasir:</span>
                <span>Sistem LetsShop</span>
            </div>
        </div>
        <div class="receipt-items">
            ${itemsHTML}
        </div>
        <div class="receipt-totals">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>${formatCurrency(order.total)}</span>
            </div>
            <div class="total-row">
                <span>Ongkos Kirim:</span>
                <span>${formatCurrency(order.total > 200000 ? 0 : 10000)}</span>
            </div>
            ${order.total > 500000 ? `
            <div class="total-row discount">
                <span>Diskon (10%):</span>
                <span>-${formatCurrency(order.total * 0.1)}</span>
            </div>
            ` : ''}
            <div class="total-row grand-total">
                <span>TOTAL:</span>
                <span>${formatCurrency(order.total)}</span>
            </div>
        </div>
        <div class="receipt-footer">
            <p>Terima kasih telah berbelanja di LetsShop!</p>
            <p>Barang yang sudah dibeli tidak dapat dikembalikan</p>
        </div>
    `;
    
    // Setup print button
    const printBtn = document.getElementById('print-receipt');
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    // Setup download button
    const downloadBtn = document.getElementById('download-receipt');
    downloadBtn.addEventListener('click', () => {
        const receiptText = receiptContent.innerText;
        const blob = new Blob([receiptText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nota-${order.id}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification('Nota berhasil diunduh');
    });
    
    modal.classList.add('show');
};

// Modal rating
const showRatingModal = (orderId) => {
    const order = state.history.find(o => o.id === orderId);
    if (!order || !order.items || order.items.length === 0) return;
    
    // Ambil produk pertama dari order untuk rating
    const product = order.items[0];
    const productDetails = products.find(p => p.name === product.name);
    
    if (!productDetails) return;
    
    state.currentProductRating = {
        orderId,
        productId: productDetails.id,
        productName: product.name,
        productImage: product.image,
        productPrice: product.price
    };
    
    const modal = document.getElementById('rating-modal');
    const productImg = document.getElementById('rating-product-img');
    const productName = document.getElementById('rating-product-name');
    const productPrice = document.getElementById('rating-product-price');
    
    productImg.src = product.image;
    productName.textContent = product.name;
    productPrice.textContent = formatCurrency(product.price);
    
    // Reset rating
    const stars = document.querySelectorAll('.stars-rating i');
    stars.forEach(star => {
        star.className = 'far fa-star';
        star.dataset.rating = star.getAttribute('data-rating');
    });
    
    document.getElementById('rating-comment').value = '';
    document.getElementById('rating-text').textContent = 'Klik bintang untuk memberi rating';
    
    // Setup rating stars
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            
            // Update stars display
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.className = 'fas fa-star';
                } else {
                    s.className = 'far fa-star';
                }
            });
            
            // Update rating text
            const ratingTexts = [
                'Sangat Buruk',
                'Buruk',
                'Cukup',
                'Baik',
                'Sangat Baik'
            ];
            document.getElementById('rating-text').textContent = ratingTexts[rating - 1];
        });
    });
    
    // Submit rating
    const submitBtn = document.getElementById('submit-rating');
    submitBtn.onclick = () => {
        const selectedRating = document.querySelectorAll('.stars-rating i.fas').length;
        const comment = document.getElementById('rating-comment').value;
        
        if (selectedRating === 0) {
            showNotification('Harap beri rating terlebih dahulu', 'error');
            return;
        }
        
        // Simpan rating
        state.ratings.push({
            productId: state.currentProductRating.productId,
            orderId: state.currentProductRating.orderId,
            rating: selectedRating,
            comment: comment,
            date: new Date().toLocaleString('id-ID')
        });
        
        saveState();
        modal.classList.remove('show');
        showNotification('Rating berhasil dikirim!');
        
        // Update rating produk di data
        const productIndex = products.findIndex(p => p.id === state.currentProductRating.productId);
        if (productIndex !== -1) {
            // Simulasi update rating (di real app ini harus ke backend)
            products[productIndex].rating = (products[productIndex].rating + selectedRating) / 2;
        }
    };
    
    modal.classList.add('show');
};

// Setup search
const setupSearch = () => {
    const searchToggle = document.getElementById('search-toggle');
    const searchBox = document.getElementById('search-box');
    
    searchToggle.addEventListener('click', () => {
        searchBox.classList.toggle('show');
        if (searchBox.classList.contains('show')) {
            searchBox.querySelector('input').focus();
        }
    });
    
    // Search functionality
    const searchInput = searchBox.querySelector('input');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm.length >= 2) {
            const filteredProducts = products.filter(product =>
                product.name.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
            );
            
            // Tampilkan hasil di halaman home
            if (document.getElementById('home').classList.contains('active')) {
                renderProducts(filteredProducts, 'product-grid');
            }
        } else if (searchTerm.length === 0) {
            // Tampilkan semua produk jika search kosong
            if (document.getElementById('home').classList.contains('active')) {
                renderAllProducts();
            }
        }
    });
};

// Setup modal close
const setupModalClose = () => {
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close');
    
    // Close modal ketika klik di luar
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    });
    
    // Close modal dengan tombol close
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.classList.remove('show');
            }
        });
    });
};

// Setup kategori
const setupCategories = () => {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            const filteredProducts = products.filter(p => p.category === category);
            
            // Tampilkan produk kategori di halaman home
            renderProducts(filteredProducts, 'product-grid');
            
            // Scroll ke produk
            document.getElementById('product-grid').scrollIntoView({ behavior: 'smooth' });
            
            showNotification(`Menampilkan produk ${card.querySelector('span').textContent}`);
        });
    });
};

// Timer flash sale
const setupFlashSaleTimer = () => {
    const timerBoxes = document.querySelectorAll('.timer-box');
    
    const updateTimer = () => {
        // Simulasi waktu countdown
        let hours = parseInt(timerBoxes[0].textContent);
        let minutes = parseInt(timerBoxes[1].textContent);
        let seconds = parseInt(timerBoxes[2].textContent);
        
        seconds--;
        
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
                
                if (hours < 0) {
                    // Reset timer jika habis
                    hours = 2;
                    minutes = 45;
                    seconds = 18;
                }
            }
        }
        
        timerBoxes[0].textContent = hours.toString().padStart(2, '0');
        timerBoxes[1].textContent = minutes.toString().padStart(2, '0');
        timerBoxes[2].textContent = seconds.toString().padStart(2, '0');
    };
    
    setInterval(updateTimer, 1000);
};

// Inisialisasi aplikasi
const initApp = () => {
    renderFlashSale();
    renderAllProducts();
    renderPromoProducts();
    renderFavorites();
    updateCartUI();
    renderHistory();
    
    setupNavigation();
    setupCheckout();
    setupSearch();
    setupModalClose();
    setupCategories();
    setupFlashSaleTimer();
    
    // Update cart count di badge
    const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = cartCount;
};

// Jalankan aplikasi ketika DOM siap
document.addEventListener('DOMContentLoaded', initApp);