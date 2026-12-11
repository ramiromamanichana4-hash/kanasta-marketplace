const products = [
  { id: 1, name: "Air Shift 260", type: "Zapatillas Running", price: 149, category: "Running", color: "#ff663c", tag: "Nuevo" },
  { id: 2, name: "Pulse Court", type: "Zapatillas Lifestyle", price: 125, category: "Lifestyle", color: "#87a8ff", tag: "Bestseller" },
  { id: 3, name: "Core Flex", type: "Calzado Training", price: 135, category: "Training", color: "#dfff00", tag: "" },
  { id: 4, name: "Motion 3", type: "Zapatillas Running", price: 160, category: "Running", color: "#f2a6b7", tag: "Nuevo" },
  { id: 5, name: "Street 90", type: "Zapatillas Lifestyle", price: 118, category: "Lifestyle", color: "#5c5c5c", tag: "" },
  { id: 6, name: "Vault High", type: "Zapatillas Urbanas", price: 155, category: "Lifestyle", color: "#b4b09f", tag: "Limitado" },
  { id: 7, name: "Agility Lite", type: "Calzado Training", price: 128, category: "Training", color: "#66c6a5", tag: "" },
  { id: 8, name: "Tempo Max", type: "Zapatillas Running", price: 172, category: "Running", color: "#ffb000", tag: "Nuevo" }
];

const grid = document.getElementById("productGrid");
const cart = new Map();

function renderProducts(items) {
  grid.innerHTML = items.map(product => `
    <article class="product-card">
      <div class="product-image" style="--shoe-color:${product.color}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <div class="mini-shoe"></div>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.type}</p>
        <div class="product-bottom">
          <strong>$${product.price}</strong>
          <button class="add-button" data-id="${product.id}" aria-label="Agregar ${product.name}">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

renderProducts(products);

grid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.id));
  cart.set(product.id, (cart.get(product.id) || 0) + 1);
  updateCart();
  openCart();
});

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

function updateCart() {
  const count = [...cart.values()].reduce((sum, value) => sum + value, 0);
  document.getElementById("cartCount").textContent = count;
  if (!count) {
    cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>';
    return;
  }
  cartItems.innerHTML = [...cart.entries()].map(([id, quantity]) => {
    const product = products.find(item => item.id === id);
    return `
      <div class="cart-item">
        <div class="cart-swatch" style="border-color:${product.color}"></div>
        <div><h3>${product.name}</h3><p>Cantidad: ${quantity}</p></div>
        <strong>$${product.price * quantity}</strong>
      </div>
    `;
  }).join("");
}

updateCart();
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

const searchPanel = document.getElementById("searchPanel");
document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.toggle("open");
  if (searchPanel.classList.contains("open")) document.getElementById("searchInput").focus();
});

document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.toLowerCase();
  renderProducts(products.filter(product =>
    `${product.name} ${product.type} ${product.category}`.toLowerCase().includes(query)
  ));
});

document.querySelectorAll("[data-category]").forEach(link => {
  link.addEventListener("click", () => {
    const category = link.dataset.category;
    renderProducts(products.filter(product => product.category === category));
  });
});
