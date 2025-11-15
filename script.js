/* ---------------- PRODUCT LIST WITH LOCAL IMAGES ---------------- */
const products = [
    { id: 1, name: "Accessories", category: "accessories", price: 300, img: "Assets/accessories.jpg" },
    { id: 2, name: "Backpack", category: "backpack", price: 1200, img: "Assets/backpack.jpg" },
    { id: 3, name: "Ceramic Mug", category: "ceramic mug", price: 250, img: "Assets/ceramic mug.jpg" },
    { id: 4, name: "Smartphone", category: "smartphone", price: 18000, img: "Assets/smartphone.jpg" },
    { id: 5, name: "Sport Cap", category: "sport cap", price: 450, img: "Assets/sport cap.jpg" },
];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ---------------- DISPLAY PRODUCTS ---------------- */
function displayProducts(items) {
    productList.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart 🛒</button>
        </div>
    `).join("");
}

/* ---------------- FILTER PRODUCTS ---------------- */
function filterProducts() {
    const category = document.getElementById("categoryFilter").value;
    const price = document.getElementById("priceFilter").value;

    let filtered = products;

    if (category !== "all") {
        filtered = filtered.filter(p => p.category === category);
    }

    if (price === "low") filtered = filtered.filter(p => p.price < 500);
    if (price === "mid") filtered = filtered.filter(p => p.price >= 500 && p.price <= 1500);
    if (price === "high") filtered = filtered.filter(p => p.price > 1500);

    displayProducts(filtered);
}

document.getElementById("categoryFilter").addEventListener("change", filterProducts);
document.getElementById("priceFilter").addEventListener("change", filterProducts);

/* ---------------- ADD TO CART ---------------- */
function addToCart(id) {
    const productIndex = cart.findIndex(item => item.id === id);
    if (productIndex === -1) {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    } else {
        cart[productIndex].quantity += 1;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

/* ---------------- REMOVE FROM CART ---------------- */
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

/* ---------------- UPDATE CART ---------------- */
function updateCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `<li>Your cart is empty.</li>`;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <li>
                ${item.name} - ₹${item.price} × ${item.quantity} 
                <button onclick="removeFromCart(${item.id})" style="margin-left:10px; padding:2px 6px; font-size:12px;">Remove</button>
            </li>
        `).join("");
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = total * 0.18;
    const grandTotal = total + tax;

    document.getElementById("total").innerText = `Total: ₹${total}`;
    document.getElementById("tax").innerText = `GST (18%): ₹${tax.toFixed(2)}`;
    document.getElementById("grandTotal").innerText = `Grand Total: ₹${grandTotal.toFixed(2)}`;
    document.getElementById("cart-count").innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

/* ---------------- SEARCH FUNCTION ---------------- */
document.getElementById("searchInput").addEventListener("input", function () {
    const search = this.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search)
    );
    displayProducts(filtered);
});

/* ---------------- INITIAL LOAD ---------------- */
displayProducts(products);
updateCart();