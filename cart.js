// cart.js

// Update cart icon
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let count = cart.length;
    let cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = count;
    }
}

// Add to cart function (GLOBAL)
window.addToCart = function (item) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    let existingItem = cart.find(x => x.name === item.name && x.option === item.option);
    if (existingItem) {
        existingItem.quantity += item.quantity;
    } else {
        cart.push(item);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
};



// Listen for all "Add to Cart" button clicks
// Listen for all "Add to Cart" button clicks
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('add-to-cart')) {
        let name = e.target.getAttribute('data-name');
        let price = parseFloat(e.target.getAttribute('data-price'));
        let image = e.target.getAttribute('data-image');

        addToCart({
            name: name,
            price: price,
            image: image,
            quantity: 1,
            option: "" // homepage buttons don't pick Fish/Meat
        });
    }
});

// Run on page load
document.addEventListener('DOMContentLoaded', updateCartCount);
