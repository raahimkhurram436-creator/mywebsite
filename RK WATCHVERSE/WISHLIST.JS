// wishlist.js

// Get wishlist from localStorage or initialize empty array
function getWishlist() {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
}

// Save wishlist array to localStorage
function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Check if product already in wishlist by name
function isInWishlist(name) {
    const wishlist = getWishlist();
    return wishlist.some(item => item.name === name);
}

// Add product to wishlist
function addToWishlist(product) {
    const wishlist = getWishlist();

    if (isInWishlist(product.name)) {
        alert(`${product.name} is already in your wishlist.`);
        return;
    }

    wishlist.push(product);
    saveWishlist(wishlist);
    alert(`${product.name} added to your wishlist!`);
    updateWishlistCount();
}

// Remove product from wishlist by name
function removeFromWishlist(name) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(item => item.name !== name);
    saveWishlist(wishlist);
    alert(`${name} removed from your wishlist.`);
    updateWishlistCount();
}

// Update wishlist count display (optional)
function updateWishlistCount() {
    const count = getWishlist().length;
    const countElement = document.getElementById('wishlist-count');
    if (countElement) {
        countElement.textContent = count;
    }
}

// Initialize wishlist buttons on the page
function initWishlistButtons() {
    document.querySelectorAll('.add-to-wishlist').forEach(button => {
        button.addEventListener('click', () => {
            const productBox = button.closest('.product, .product-detail');
            const name = button.getAttribute('data-name') || productBox.querySelector('h3, h2').textContent.trim();
            const price = button.getAttribute('data-price') || null;
            const img = productBox.querySelector('img').src;

            const product = { name, price, img };
            addToWishlist(product);
        });
    });
}

// Call this on page load
document.addEventListener('DOMContentLoaded', () => {
    initWishlistButtons();
    updateWishlistCount();
});
