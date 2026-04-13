/* ===========================
   KIDO'S ELECTRONIC SHOP
   script.js
   =========================== */

// ============================
// PRODUCT DATA
// ============================
const products = [
  // PHONES
  { id: 1, name: "Samsung Galaxy S24 Ultra", brand: "Samsung", category: "phones", price: 145000, oldPrice: 165000, rating: 4.8, reviews: 320, emoji: "📱", badge: "HOT" },
  { id: 2, name: "iPhone 15 Pro Max", brand: "Apple", category: "phones", price: 185000, oldPrice: 200000, rating: 4.9, reviews: 512, emoji: "📱", badge: "NEW" },
  { id: 3, name: "Tecno Camon 30 Pro", brand: "Tecno", category: "phones", price: 28000, oldPrice: 33000, rating: 4.3, reviews: 180, emoji: "📱", badge: "SALE" },
  { id: 4, name: "Xiaomi Redmi Note 13", brand: "Xiaomi", category: "phones", price: 22000, oldPrice: 26000, rating: 4.4, reviews: 245, emoji: "📱", badge: "" },

  // LAPTOPS
  { id: 5, name: "MacBook Air M3", brand: "Apple", category: "laptops", price: 185000, oldPrice: 200000, rating: 4.9, reviews: 290, emoji: "💻", badge: "NEW" },
  { id: 6, name: "HP Pavilion 15", brand: "HP", category: "laptops", price: 68000, oldPrice: 78000, rating: 4.5, reviews: 165, emoji: "💻", badge: "SALE" },
  { id: 7, name: "Lenovo ThinkPad X1", brand: "Lenovo", category: "laptops", price: 155000, oldPrice: 170000, rating: 4.7, reviews: 130, emoji: "💻", badge: "" },
  { id: 8, name: "Dell XPS 15", brand: "Dell", category: "laptops", price: 178000, oldPrice: 195000, rating: 4.8, reviews: 210, emoji: "💻", badge: "HOT" },

  // AUDIO
  { id: 9, name: "Sony WH-1000XM5", brand: "Sony", category: "audio", price: 42000, oldPrice: 52000, rating: 4.9, reviews: 415, emoji: "🎧", badge: "HOT" },
  { id: 10, name: "AirPods Pro 2nd Gen", brand: "Apple", category: "audio", price: 35000, oldPrice: 40000, rating: 4.8, reviews: 380, emoji: "🎧", badge: "" },
  { id: 11, name: "JBL Charge 5", brand: "JBL", category: "audio", price: 18000, oldPrice: 22000, rating: 4.6, reviews: 290, emoji: "🔊", badge: "SALE" },
  { id: 12, name: "Sennheiser HD 450BT", brand: "Sennheiser", category: "audio", price: 25000, oldPrice: 30000, rating: 4.5, reviews: 115, emoji: "🎧", badge: "" },

  // TVs
  { id: 13, name: "Samsung 65\" QLED 4K", brand: "Samsung", category: "tvs", price: 145000, oldPrice: 175000, rating: 4.8, reviews: 220, emoji: "📺", badge: "HOT" },
  { id: 14, name: "LG 55\" OLED Smart TV", brand: "LG", category: "tvs", price: 125000, oldPrice: 145000, rating: 4.7, reviews: 190, emoji: "📺", badge: "SALE" },
  { id: 15, name: "TCL 43\" 4K UHD", brand: "TCL", category: "tvs", price: 48000, oldPrice: 58000, rating: 4.4, reviews: 145, emoji: "📺", badge: "" },

  // WEARABLES
  { id: 16, name: "Apple Watch Series 9", brand: "Apple", category: "wearables", price: 62000, oldPrice: 72000, rating: 4.8, reviews: 340, emoji: "⌚", badge: "NEW" },
  { id: 17, name: "Samsung Galaxy Watch 6", brand: "Samsung", category: "wearables", price: 38000, oldPrice: 45000, rating: 4.6, reviews: 215, emoji: "⌚", badge: "" },
  { id: 18, name: "Xiaomi Smart Band 8", brand: "Xiaomi", category: "wearables", price: 8500, oldPrice: 11000, rating: 4.5, reviews: 480, emoji: "⌚", badge: "SALE" },

  // ACCESSORIES
  { id: 19, name: "Anker PowerCore 26800mAh", brand: "Anker", category: "accessories", price: 6500, oldPrice: 8000, rating: 4.7, reviews: 520, emoji: "🔋", badge: "HOT" },
  { id: 20, name: "USB-C 65W GaN Charger", brand: "Baseus", category: "accessories", price: 2800, oldPrice: 3500, rating: 4.5, reviews: 310, emoji: "🔌", badge: "SALE" },
  { id: 21, name: "Laptop Stand Pro", brand: "Twelve South", category: "accessories", price: 4200, oldPrice: 5000, rating: 4.6, reviews: 185, emoji: "🖥️", badge: "" },
  { id: 22, name: "Wireless Mouse & Keyboard", brand: "Logitech", category: "accessories", price: 7500, oldPrice: 9000, rating: 4.8, reviews: 260, emoji: "🖱️", badge: "NEW" },
];

// ============================
// CART STATE
// ============================
let cart = [];

// ============================
// LOADER
// ============================
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1600);
});

// ============================
// NAVBAR SCROLL
// ============================
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  const backTop = document.getElementById("backTop");
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
    backTop.classList.add("visible");
  } else {
    navbar.classList.remove("scrolled");
    backTop.classList.remove("visible");
  }
  updateActiveNav();
});

function updateActiveNav() {
  const sections = ["home", "categories", "deals", "products", "contact"];
  const links = document.querySelectorAll(".nav-link");
  let current = "";
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  links.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
  });
}

// ============================
// MOBILE MENU
// ============================
function toggleMobile() {
  document.getElementById("mobileMenu").classList.toggle("open");
}
function closeMobile() {
  document.getElementById("mobileMenu").classList.remove("open");
}

// ============================
// TOAST NOTIFICATION
// ============================
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ============================
// RENDER PRODUCTS
// ============================
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-muted);">
      <i class="fas fa-search" style="font-size:3rem;margin-bottom:1rem;display:block;color:var(--border);"></i>
      No products found. Try a different search.
    </div>`;
    return;
  }
  list.forEach((p, i) => {
    const stars = "★".repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? "½" : "");
    const badgeClass = p.badge === "NEW" ? "new" : "";
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <div class="product-img">
        <span>${p.emoji}</span>
        ${p.badge ? `<span class="product-badge ${badgeClass}">${p.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          ${stars} <span>(${p.reviews} reviews)</span>
        </div>
        <div class="product-price-row">
          <div class="price-block">
            <span class="price-current">KSh ${p.price.toLocaleString()}</span>
            ${p.oldPrice ? `<span class="price-old">KSh ${p.oldPrice.toLocaleString()}</span>` : ""}
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})" title="Add to Cart">
            <i class="fas fa-cart-plus"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ============================
// FILTER CATEGORY
// ============================
function filterCategory(cat, btn) {
  const filtered = cat === "all" ? products : products.filter((p) => p.category === cat);
  renderProducts(filtered);

  // Update filter button active state
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  // Scroll to products
  if (cat !== "all") {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  }
}

// ============================
// SEARCH
// ============================
function searchProducts() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!query) {
    renderProducts(products);
    return;
  }
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  );
  renderProducts(filtered);
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchProducts();
});

// ============================
// CART FUNCTIONS
// ============================
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  showToast(`✓ ${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
  renderCart();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  updateCart();
  renderCart();
}

function updateCart() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = total;
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty</p>
        <p style="font-size:0.8rem;margin-top:0.5rem;">Add some products to get started!</p>
      </div>`;
    totalEl.textContent = "KSh 0";
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <span class="cart-item-icon">${item.emoji}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">KSh ${item.price.toLocaleString()}</div>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `
    )
    .join("");

  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.textContent = `KSh ${grandTotal.toLocaleString()}`;
}

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  sidebar.classList.toggle("open");
  overlay.classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) {
    showToast("⚠️ Your cart is empty!");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  showToast(`🎉 Order placed! Total: KSh ${total.toLocaleString()}`);
  cart = [];
  updateCart();
  toggleCart();
}

// ============================
// COUNTDOWN TIMER
// ============================
function startCountdown() {
  let hours = 8, minutes = 44, seconds = 59;
  setInterval(() => {
    seconds--;
    if (seconds < 0) { seconds = 59; minutes--; }
    if (minutes < 0) { minutes = 59; hours--; }
    if (hours < 0) { hours = 8; minutes = 44; seconds = 59; }
    document.getElementById("cdH").textContent = String(hours).padStart(2, "0");
    document.getElementById("cdM").textContent = String(minutes).padStart(2, "0");
    document.getElementById("cdS").textContent = String(seconds).padStart(2, "0");
  }, 1000);
}

// ============================
// CONTACT FORM
// ============================
function submitForm(e) {
  e.preventDefault();
  showToast("✅ Message sent! We'll reply within 24 hours.");
  e.target.reset();
}

// ============================
// NEWSLETTER
// ============================
function subscribeNewsletter(e) {
  e.preventDefault();
  const emailInput = document.getElementById("newsletterEmail");
  const email = emailInput ? emailInput.value.trim() : "";
  if (!email || !email.includes("@")) {
    showToast("⚠️ Please enter a valid email address.");
    return;
  }
  showToast("🎉 Subscribed! Welcome to Kido's newsletter.");
  if (emailInput) emailInput.value = "";
}

// ============================
// SCROLL ANIMATIONS
// ============================
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".cat-card, .feature-card, .testi-card, .info-card").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
}

// ============================
// INIT
// ============================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  startCountdown();
  initScrollAnimations();
});