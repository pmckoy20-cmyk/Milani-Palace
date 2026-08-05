// ---------- Your WhatsApp business number ----------
// Format: country code + number, no spaces, no plus sign, no dashes
const WHATSAPP_NUMBER = "5016310428";

// ---------- Sample products, grouped by category ----------
// "category" must match the id used in index.html (e.g. cat-hair)
// Replace "color" with a real photo later.
const products = [
  { id: 1, name: "Gold Hair Clip Set", price: 12.00, color: "#f6a6c1", category: "cat-hair" },
  { id: 2, name: "Pearl Hair Pins",    price: 9.00,  color: "#f6a6c1", category: "cat-hair" },

  { id: 3, name: "Water Bottle Sleeve", price: 15.00, color: "#2ec4c6", category: "cat-cups" },
  { id: 4, name: "Insulated Tumbler",   price: 22.00, color: "#2ec4c6", category: "cat-cups" },

  { id: 5, name: "Beaded Necklace", price: 18.00, color: "#e0b0ff", category: "cat-jewelry" },
  { id: 6, name: "Hoop Earrings",   price: 14.00, color: "#e0b0ff", category: "cat-jewelry" },

  { id: 7, name: "White Sneakers", price: 60.00, color: "#b83b70", category: "cat-shoes" },
  { id: 8, name: "Strappy Sandals",price: 38.00, color: "#b83b70", category: "cat-shoes" },

  { id: 9, name: "Blue Sundress",  price: 45.00, color: "#ff8fab", category: "cat-clothing" },
  { id: 10, name: "Denim Skirt",   price: 30.00, color: "#ff8fab", category: "cat-clothing" },

  { id: 11, name: "Woven Tote Bag", price: 32.00, color: "#4a9d9e", category: "cat-bags" },
  { id: 12, name: "Crossbody Bag",  price: 28.00, color: "#4a9d9e", category: "cat-bags" },

  { id: 13, name: "Kids Romper",     price: 25.00, color: "#ffb6c8", category: "cat-kids" },
  { id: 14, name: "Kids Jeans",      price: 20.00, color: "#ffb6c8", category: "cat-kids" },
];

// Human-readable titles for each category id
const categoryTitles = {
  "cat-hair": "Hair accessories",
  "cat-cups": "Cups & tumblers",
  "cat-jewelry": "Jewelry",
  "cat-shoes": "Women's shoes",
  "cat-clothing": "Women's clothing",
  "cat-bags": "Bags",
  "cat-kids": "Kids' clothing",
};

// ---------- Cart state ----------
let cart = [];

// ---------- Render products, grouped into one section per category ----------
const sectionsContainer = document.getElementById("product-sections");

function renderProducts() {
  sectionsContainer.innerHTML = "";

  Object.keys(categoryTitles).forEach((categoryId) => {
    const itemsInCategory = products.filter((p) => p.category === categoryId);
    if (itemsInCategory.length === 0) return;

    const section = document.createElement("section");
    section.className = "category-section";
    section.id = categoryId;

    const heading = document.createElement("h2");
    heading.textContent = categoryTitles[categoryId];
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "products";

    itemsInCategory.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-image" style="background:${product.color}">${product.name}</div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="product-price">$${product.price.toFixed(2)}</p>
          <button class="add-to-cart" data-id="${product.id}">Add to cart</button>
        </div>
      `;
      grid.appendChild(card);
    });

    section.appendChild(grid);
    sectionsContainer.appendChild(section);
  });
}

// ---------- Cart logic ----------
function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  openCart();
}

function changeQty(productId, delta) {
  const item = cart.find((item) => item.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function cartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");

function renderCart() {
  cartCountEl.textContent = cartCount();
  cartTotalEl.textContent = `$${cartTotal().toFixed(2)}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart-msg">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>$${item.price.toFixed(2)} x ${item.qty}</span>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${item.id}" data-action="dec">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-action="inc">+</button>
          <button class="remove-btn" data-id="${item.id}" data-action="remove">Remove</button>
        </div>
      </div>
    `
    )
    .join("");
}

// ---------- Cart drawer open/close ----------
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cart-toggle").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ---------- Event delegation: add-to-cart buttons live inside dynamically created sections ----------
sectionsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    const id = Number(e.target.dataset.id);
    addToCart(id);
  }
});

cartItemsEl.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  const action = e.target.dataset.action;
  if (action === "inc") changeQty(id, 1);
  if (action === "dec") changeQty(id, -1);
  if (action === "remove") removeFromCart(id);
});

// ---------- Checkout via WhatsApp ----------
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty. Add something first!");
    return;
  }

  let message = "Hi! I'd like to order:%0A";
  cart.forEach((item) => {
    message += `- ${item.qty}x ${item.name} ($${(item.price * item.qty).toFixed(2)})%0A`;
  });
  message += `%0ATotal: $${cartTotal().toFixed(2)}%0A%0A`;
  message += "Name: %0APickup or delivery: %0A";

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(url, "_blank");
});

// ---------- Hero carousel ----------
const heroCarousel = document.getElementById("hero-carousel");
const heroSlides = heroCarousel.querySelectorAll(".hero-slide");
const heroDotsContainer = heroCarousel.querySelector(".hero-dots");
let heroCurrent = 0;
let heroTimer;

heroSlides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => goToHeroSlide(i));
  heroDotsContainer.appendChild(dot);
});
const heroDots = heroDotsContainer.querySelectorAll(".dot");

function goToHeroSlide(index) {
  heroSlides[heroCurrent].classList.remove("active");
  heroDots[heroCurrent].classList.remove("active");
  heroCurrent = index;
  heroSlides[heroCurrent].classList.add("active");
  heroDots[heroCurrent].classList.add("active");
  resetHeroTimer();
}

function nextHeroSlide() {
  goToHeroSlide((heroCurrent + 1) % heroSlides.length);
}

function resetHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(nextHeroSlide, 4000);
}

resetHeroTimer();

// ---------- Start ----------
renderProducts();
renderCart();