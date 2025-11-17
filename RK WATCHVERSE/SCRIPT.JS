// script.js

// Initialize or fetch cart from localStorage
let cart = JSON.parse(localStorage.getItem("rk_watchverse_cart")) || [];

// Update cart count in nav
function updateCartCount() {
    const countSpan = document.getElementById("cart-count");
    if (countSpan) {
        let totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
        countSpan.textContent = totalCount;
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("rk_watchverse_cart", JSON.stringify(cart));
    updateCartCount();
}

// Add product to cart
function addToCart(name, price) {
    const existingProduct = cart.find(p => p.name === name);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ name, price: Number(price), quantity: 1 });
    }
    saveCart();
    alert(`"${name}" added to cart!`);
}

// Buy now action (adds to cart then redirects to cart page)
function buyNow(name, price) {
    addToCart(name, price);
    window.location.href = "cart.html";
}

// Remove item from cart by index
function removeFromCart(index) {
    if (index > -1 && index < cart.length) {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    }
}

// Change quantity in cart
function changeQuantity(index, newQty) {
    if (index > -1 && index < cart.length) {
        if (newQty <= 0) {
            removeFromCart(index);
        } else {
            cart[index].quantity = newQty;
            saveCart();
            renderCart();
        }
    }
}

// Render cart items in cart.html
function renderCart() {
    const tableBody = document.querySelector("#cartTable tbody");
    const totalDisplay = document.getElementById("cartTotal");

    if (!tableBody || !totalDisplay) return;

    tableBody.innerHTML = "";

    if (cart.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5">Your cart is empty.</td></tr>`;
        totalDisplay.textContent = "Total: ₹0";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>
                <input type="number" min="1" value="${item.quantity}" data-index="${index}" class="qty-input" />
            </td>
            <td>₹${itemTotal.toFixed(2)}</td>
            <td><button class="remove-btn" data-index="${index}">Remove</button></td>
        `;
        tableBody.appendChild(row);
    });

    totalDisplay.textContent = `Total: ₹${total.toFixed(2)}`;

    // Attach event listeners for quantity inputs
    document.querySelectorAll(".qty-input").forEach(input => {
        input.addEventListener("change", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            const newQty = parseInt(e.target.value);
            if (isNaN(newQty) || newQty < 1) {
                e.target.value = cart[idx].quantity;
                alert("Quantity must be 1 or more.");
                return;
            }
            changeQuantity(idx, newQty);
        });
    });

    // Attach event listeners for remove buttons
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            removeFromCart(idx);
        });
    });
}

// Add event listeners to buttons (Add to Cart & Buy Now)
function setupButtons() {
    document.querySelectorAll("button.add-to-cart").forEach(button => {
        button.addEventListener("click", () => {
            const name = button.getAttribute("data-name");
            const price = button.getAttribute("data-price");
            addToCart(name, price);
        });
    });

    document.querySelectorAll("button.buy-now").forEach(button => {
        button.addEventListener("click", () => {
            const name = button.getAttribute("data-name");
            const price = button.getAttribute("data-price");
            buyNow(name, price);
        });
    });
}

// Proceed to checkout button
function setupCheckoutButton() {
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cart.length === 0) {
                alert("Your cart is empty.");
            } else {
                window.location.href = "checkout.html";
            }
        });
    }
}

// On page load
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    setupButtons();
    renderCart();
    setupCheckoutButton();
});
