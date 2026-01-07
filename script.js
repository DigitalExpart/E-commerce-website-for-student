// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Product data
const products = {
    'ysl-heels': { id: 'ysl-heels', name: 'YSL Heels', price: 1500, image: 'images/ysl1.jpg' },
    'black-jeans': { id: 'black-jeans', name: 'Black jeans', price: 100, image: 'images/blackjeans1.jpg.webp' },
    'dior-dress': { id: 'dior-dress', name: 'Dior red dress', price: 400, image: 'images/diordress1.webp' },
    'saint-lauren-bag': { id: 'saint-lauren-bag', name: 'Saint Lauren bag', price: 2000, image: 'images/bag1.jpg' },
    'royal-blue-dress': { id: 'royal-blue-dress', name: 'Royal Blue dress', price: 50, image: 'images/bluedress1.jpg.webp' },
    'celine-blouse': { id: 'celine-blouse', name: 'Celine White blouse', price: 100, image: 'images/whiteblouse1.tif.avif' },
    'chestnut-uggs': { id: 'chestnut-uggs', name: 'Chestnut uggs', price: 100, image: 'images/uggs1.jpg' },
    'osprey-scarf': { id: 'osprey-scarf', name: 'Osprey London scarf', price: 200, image: 'images/scarf1.jpg.avif' },
    'white-tee': { id: 'white-tee', name: 'White shirt', price: 400, image: 'images/whiteshirt1.jxl' },
    'nike-hoodie': { id: 'nike-hoodie', name: 'Black Nike hoodie', price: 2000, image: 'images/nikeblackhoodie.jpg.webp' },
    'chloe-sweatshirt': { id: 'chloe-sweatshirt', name: 'Chloe grey sweatshirt', price: 150, image: 'images/chloegreyjumper.jpeg.avif' },
    'black-dress': { id: 'black-dress', name: 'Black dress', price: 2000, image: 'images/blackdress1.png.webp' },
    'flat-shoes': { id: 'flat-shoes', name: 'flat shoes', price: 40, image: 'images/flats.shoes.jpg' },
    'Sneakers-shoes': { id: 'Sneakers-shoes', name: 'Sneakers', price: 20, image: 'images/sneakersshoes.jpg' },
    'backpack': { id: 'backpack', name: 'backpack', price: 100, image: 'images/backpack.webp' },
    'handbag': { id: 'handbag', name: 'michael kors bag', price: 100, image: 'images/handbag.webp' },
    'skincare': { id: 'skincare', name: 'skincare', price: 50, image: 'images/skincare.jpg' },
    'haircare': { id: 'haircare', name: 'haircare', price: 100, image: 'images/haircare.png.webp' },
    'perfume': { id: 'perfume', name: 'Good girl perfume', price: 400, image: 'images/perfume.jpg' },
    'jewellery': { id: 'jewellery', name: 'van cleef bracelet', price: 50, image: 'images/jewellery.jpg' },
    'sunglasses': { id: 'sunglasses', name: 'Raven sunglasses', price: 400, image: 'images/sunglasses.jpg.webp' }
}
    
    

// Add to cart
function addToCart(productId, size = 'Medium', quantity = 1) {
    const product = products[productId];
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartBadge();
    showNotification('Item added to cart!');
}

// Remove from cart
function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
    updateCartBadge();
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
    }
}

// Update quantity
function updateQuantity(productId, size, newQuantity) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId, size);
        } else {
            item.quantity = parseInt(newQuantity);
            saveCart();
            if (window.location.pathname.includes('cart.html')) {
                loadCart();
            }
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart count
function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Update cart badge
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    const count = getCartCount();
    if (badge) {
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'flex';
            badge.style.alignItems = 'center';
            badge.style.justifyContent = 'center';
            badge.style.lineHeight = '24px';
            badge.style.height = '24px';
            badge.style.width = '24px';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Reload cart from localStorage when page loads (for cross-page consistency)
function reloadCart() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #0d0200;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Load cart page
function loadCart() {
    const cartTable = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartTable) return;
    
    if (cart.length === 0) {
        cartTable.innerHTML = '<tr><td colspan="3" style="text-align: center; padding: 40px;">Your cart is empty</td></tr>';
        if (totalPrice) {
            totalPrice.innerHTML = '<tr><td>Total</td><td>£0</td></tr>';
        }
        if (checkoutBtn) {
            checkoutBtn.style.display = 'none';
        }
        return;
    }
    
    // Always show checkout button when cart has items
    if (checkoutBtn) {
        checkoutBtn.style.display = 'block';
        checkoutBtn.style.visibility = 'visible';
        checkoutBtn.style.opacity = '1';
    }
    
    let html = '';
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        html += `
            <tr>
                <td>
                    <div class="cart-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <p>${item.name}</p>
                            <small>Size: ${item.size}</small><br>
                            <small>Price: £${item.price}</small><br>
                            <a href="#" onclick="removeFromCart('${item.id}', '${item.size}'); return false;">Remove</a>
                        </div>
                    </div>
                </td>
                <td>
                    <input type="number" value="${item.quantity}" min="1" 
                           onchange="updateQuantity('${item.id}', '${item.size}', this.value)">
                </td>
                <td>£${subtotal.toFixed(2)}</td>
            </tr>
        `;
    });
    
    cartTable.innerHTML = html;
    
    if (totalPrice) {
        const subtotal = getCartTotal();
        const tax = subtotal * 0.20; // 20% tax
        const total = subtotal + tax;
        
        totalPrice.innerHTML = `
            <tr>
                <td>Subtotal</td>
                <td>£${subtotal.toFixed(2)}</td>
            </tr>
            <tr>
                <td>Tax (20%)</td>
                <td>£${tax.toFixed(2)}</td>
            </tr>
            <tr>
                <td><strong>Total</strong></td>
                <td><strong>£${total.toFixed(2)}</strong></td>
            </tr>
        `;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    reloadCart(); // Reload cart from localStorage
    updateCartBadge();
    
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
    }
    
    // Add click handlers to product cards
    document.querySelectorAll('.col-4').forEach(card => {
        const img = card.querySelector('img');
        if (img) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function(e) {
                if (!e.target.closest('a')) {
                    const productName = card.querySelector('h4')?.textContent.toLowerCase().replace(/\s+/g, '-');
                    const productId = Object.keys(products).find(key => 
                        products[key].name.toLowerCase().replace(/\s+/g, '-') === productName
                    );
                    if (productId) {
                        window.location.href = `products.details.html?id=${productId}`;
                    }
                }
            });
        }
    });
});

// Menu toggle
function menutoggle() {
    const MenuItems = document.getElementById("MenuItems");
    if (MenuItems.style.maxHeight === "0px" || MenuItems.style.maxHeight === "") {
        MenuItems.style.maxHeight = "200px";
    } else {
        MenuItems.style.maxHeight = "0px";
    }
}
