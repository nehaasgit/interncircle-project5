// ======================================
// 1. PRODUCT DETAILS
// ======================================

const products = [
    { id: 1, name: "Laptop", price: 45000, category: "Electronics", image: "💻" },
    { id: 2, name: "Headphones", price: 1500, category: "Electronics", image: "🎧" },
    { id: 3, name: "Smart Watch", price: 2500, category: "Accessories", image: "⌚" },
    { id: 4, name: "Backpack", price: 1200, category: "Fashion", image: "🎒" },
    { id: 5, name: "Camera", price: 30000, category: "Electronics", image: "📷" },
    { id: 6, name: "Shoes", price: 2000, category: "Fashion", image: "👟" },
    { id: 7, name: "Mobile Phone", price: 18000, category: "Electronics", image: "📱" },
    { id: 8, name: "Sunglasses", price: 800, category: "Accessories", image: "🕶️" }
];


// ======================================
// 2. SHOPPING CART
// ======================================

// Load previously saved cart
let cart = JSON.parse(localStorage.getItem("cart")) || {};


// ======================================
// 3. DISPLAY PRODUCTS
// ======================================

function displayProducts() {

    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    products.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <h3>₹${product.price.toLocaleString("en-IN")}</h3>
            <button data-id="${product.id}">Add to Cart</button>
        `;

        productList.appendChild(card);

    });

}


// ======================================
// 4. ADD TO CART
// ======================================

function addToCart(id) {

    cart[id] = (cart[id] || 0) + 1;

    saveCart();

    updateCartCount();

    displayCart();

    calculateTotals();

}


// ======================================
// 5. UPDATE CART COUNT
// ======================================

function updateCartCount() {

    let count = Object.values(cart).reduce(function(total, quantity) {
        return total + quantity;
    }, 0);

    document.getElementById("cart-count").textContent = count;

}


// ======================================
// 6. DISPLAY CART ITEMS
// ======================================

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (Object.keys(cart).length === 0) {

        cartItems.innerHTML = "Your cart is empty.";

        return;
    }

    for (let id in cart) {

        const product = products.find(p => p.id === Number(id));

        if (!product) continue;

        const quantity = cart[id];

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <h3>${product.name}</h3>

            <p>Price: ₹${product.price.toLocaleString("en-IN")}</p>

            <p>Quantity: ${quantity}</p>

            <p>Item Total: ₹${(product.price * quantity).toLocaleString("en-IN")}</p>

            <button data-action="increase" data-id="${id}">+</button>

            <button data-action="decrease" data-id="${id}">-</button>

            <button data-action="remove" data-id="${id}">Remove</button>

            <hr>
        `;

        cartItems.appendChild(item);

    }

}


// ======================================
// 7. CHANGE QUANTITY
// ======================================

function changeQuantity(id, delta) {

    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {

        delete cart[id];

    }

    saveCart();

    updateCartCount();

    displayCart();

    calculateTotals();

}


// ======================================
// 8. REMOVE PRODUCT
// ======================================

function removeItem(id) {

    delete cart[id];

    saveCart();

    updateCartCount();

    displayCart();

    calculateTotals();

}


// ======================================
// 9. CALCULATE TOTALS
// ======================================

function calculateTotals() {

    let subtotal = 0;

    for (let id in cart) {

        const product = products.find(p => p.id === Number(id));

        if (product) {

            subtotal += product.price * cart[id];

        }

    }

    let delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    let total = subtotal + delivery;

    document.getElementById("subtotal").textContent =
        subtotal.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

    document.getElementById("delivery").textContent =
        delivery.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

    document.getElementById("total").textContent =
        total.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

}


// ======================================
// 10. SAVE CART
// ======================================

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}


// ======================================
// 11. PRODUCT BUTTON EVENTS
// ======================================

document.getElementById("product-list").addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {

        const id = Number(event.target.dataset.id);

        addToCart(id);

    }

});


// ======================================
// 12. CART BUTTON EVENTS
// ======================================

document.getElementById("cart-items").addEventListener("click", function(event) {

    const id = Number(event.target.dataset.id);

    const action = event.target.dataset.action;

    if (!id || !action) return;

    if (action === "increase") {

        changeQuantity(id, 1);

    }

    else if (action === "decrease") {

        changeQuantity(id, -1);

    }

    else if (action === "remove") {

        removeItem(id);

    }

});


// ======================================
// 13. CHECKOUT PREVIEW
// ======================================

document.getElementById("checkout-btn").addEventListener("click", function() {

    if (Object.keys(cart).length === 0) {

        alert("Your cart is empty! Please add products first.");

        return;

    }

    let details = "";

    for (let id in cart) {

        const product = products.find(p => p.id === Number(id));

        if (!product) continue;

        details += `
            <p>
                ${product.name} x ${cart[id]}
                = ₹${(product.price * cart[id]).toLocaleString("en-IN")}
            </p>
        `;

    }

    let subtotal = 0;

    for (let id in cart) {

        const product = products.find(p => p.id === Number(id));

        if (product) {

            subtotal += product.price * cart[id];

        }

    }

    let delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    let total = subtotal + delivery;

    details += `
        <hr>

        <p>Subtotal: ₹${subtotal.toLocaleString("en-IN")}</p>

        <p>Delivery: ₹${delivery.toLocaleString("en-IN")}</p>

        <h3>Total: ₹${total.toLocaleString("en-IN")}</h3>

        <br>

        <p><strong>Demo Checkout - No payment required.</strong></p>
    `;

    document.getElementById("checkout-details").innerHTML = details;

    document.getElementById("checkout-modal").showModal();

});


// ======================================
// 14. CLOSE CHECKOUT
// ======================================

document.getElementById("close-modal").addEventListener("click", function() {

    document.getElementById("checkout-modal").close();

});


// ======================================
// 15. INITIALIZE WEBSITE
// ======================================

displayProducts();

updateCartCount();

displayCart();

calculateTotals();