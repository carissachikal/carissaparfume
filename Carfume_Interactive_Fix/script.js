/* CARFUME — interactive fix
   Replace the existing script.js with this file.
   Keeps the existing product cards and IDs in index.html.
*/
(() => {
  "use strict";

  const WA_NUMBER = "6285150933867";
  const WA_MESSAGE = "halo kakak aku mau pesen dong.....";

  const products = {
    "Rose Cloud": { price: 149000, notes: "Rose · Peony · Vanilla", image: "images/rose-cloud.webp" },
    "Lavender Muse": { price: 159000, notes: "Lavender · Jasmine · Musk", image: "images/lavender-muse.webp" },
    "Vanilla Kiss": { price: 169000, notes: "Vanilla · Amber · Tonka", image: "images/vanilla-kiss.webp" },
    "Muse Noir": { price: 179000, notes: "Sandalwood · Musk · Bergamot", image: "images/muse-noir.webp" }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = value => new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(Number(value) || 0);

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem("carfumeCart") || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter(item =>
        item && products[item.name] &&
        Number.isFinite(Number(item.price)) &&
        Number.isFinite(Number(item.qty)) &&
        Number(item.qty) > 0
      ).map(item => ({
        name: item.name,
        price: Number(item.price),
        qty: Math.max(1, Math.floor(Number(item.qty)))
      }));
    } catch (error) {
      console.warn("Carfume: data keranjang lama tidak dapat dibaca; keranjang dimulai ulang.", error);
      return [];
    }
  }

  let cart = loadCart();
  let activeFilter = "all";
  let activeProduct = null;

  function saveCart() {
    try {
      localStorage.setItem("carfumeCart", JSON.stringify(cart));
    } catch (error) {
      console.warn("Carfume: penyimpanan keranjang tidak tersedia di browser ini.", error);
    }
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1900);
  }

  function cartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function renderCart() {
    const count = $("#cartCount");
    const items = $("#cartItems");
    const total = $("#total");

    if (count) count.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    if (total) total.textContent = money(cartTotal());
    if (!items) return;

    if (!cart.length) {
      items.innerHTML = '<p class="empty">Keranjang masih kosong ♡ Yuk pilih aroma favoritmu.</p>';
      return;
    }

    items.innerHTML = cart.map(item => `
      <div class="cart-row" data-cart-name="${item.name}">
        <div class="cart-row-info">
          <h4>${item.name}</h4>
          <p>${money(item.price)} × ${item.qty}</p>
          <strong>${money(item.price * item.qty)}</strong>
        </div>
        <div class="cart-row-actions">
          <button type="button" class="qty-btn" data-action="decrease" aria-label="Kurangi ${item.name}">−</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-action="increase" aria-label="Tambah ${item.name}">+</button>
          <button type="button" class="remove" data-action="remove">Hapus</button>
        </div>
      </div>
    `).join("");
  }

  function addToCart(name) {
    const product = products[name];
    if (!product) return;
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({ name, price: product.price, qty: 1 });
    saveCart();
    renderCart();
    showToast(`${name} berhasil ditambahkan ke keranjang ♡`);
  }

  function openCart() {
    $("#cart")?.classList.add("open");
    $("#overlay")?.classList.add("show");
    document.body.classList.add("cart-open");
  }

  function closeCart() {
    $("#cart")?.classList.remove("open");
    $("#overlay")?.classList.remove("show");
    document.body.classList.remove("cart-open");
  }

  function applyFilters() {
    const query = ($("#searchInput")?.value || "").trim().toLowerCase();
    let visible = 0;

    $$(".product").forEach(card => {
      const name = (card.dataset.name || "").toLowerCase();
      const category = (card.dataset.category || "").toLowerCase();
      const matchesCategory = activeFilter === "all" || category.split(/\s+/).includes(activeFilter);
      const matchesQuery = !query || name.includes(query) || category.includes(query);
      const show = matchesCategory && matchesQuery;
      card.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });

    const noResult = $("#noResult");
    if (noResult) noResult.style.display = visible ? "none" : "block";
  }

  function sortProducts(value) {
    const grid = $("#products");
    if (!grid) return;
    const cards = $$(".product", grid);
    cards.sort((a, b) => {
      const priceA = Number(a.dataset.price) || 0;
      const priceB = Number(b.dataset.price) || 0;
      if (value === "low") return priceA - priceB;
      if (value === "high") return priceB - priceA;
      return Number(a.dataset.order ?? 0) - Number(b.dataset.order ?? 0);
    });
    cards.forEach(card => grid.appendChild(card));
  }

  function openProduct(name) {
    const product = products[name];
    if (!product) return;
    activeProduct = name;
    const image = $("#modalImg");
    if (image) {
      image.src = product.image;
      image.alt = `Foto parfum ${name}`;
    }
    const nameEl = $("#modalName");
    const notesEl = $("#modalNotes");
    const priceEl = $("#modalPrice");
    if (nameEl) nameEl.textContent = name;
    if (notesEl) notesEl.textContent = product.notes;
    if (priceEl) priceEl.textContent = money(product.price);
    $("#modal")?.classList.add("show");
  }

  function closeProduct() {
    $("#modal")?.classList.remove("show");
    activeProduct = null;
  }

  function checkout() {
    if (!cart.length) {
      showToast("Keranjang kamu masih kosong ♡");
      return;
    }
    const lines = cart.map(item =>
      `• ${item.name} × ${item.qty} — ${money(item.price * item.qty)}`
    );
    const message = `${WA_MESSAGE}\n\n${lines.join("\n")}\n\nTotal: ${money(cartTotal())}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function init() {
    // Simpan urutan katalog asli agar pilihan Featured bisa mengembalikannya.
    $$(".product").forEach((card, index) => { card.dataset.order = String(index); });

    $("#cartBtn")?.addEventListener("click", openCart);
    $("#closeCart")?.addEventListener("click", closeCart);
    $("#overlay")?.addEventListener("click", closeCart);
    $("#checkout")?.addEventListener("click", checkout);

    $("#searchBtn")?.addEventListener("click", () => {
      const bar = $("#searchbar");
      if (!bar) return;
      bar.classList.toggle("open");
      if (bar.classList.contains("open")) $("#searchInput")?.focus();
    });

    $("#clearSearch")?.addEventListener("click", () => {
      const input = $("#searchInput");
      if (input) input.value = "";
      applyFilters();
      input?.focus();
    });

    $("#searchInput")?.addEventListener("input", applyFilters);

    $$(".filter").forEach(button => {
      button.addEventListener("click", () => {
        $$(".filter").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        activeFilter = button.dataset.filter || "all";
        applyFilters();
      });
    });

    $("#sort")?.addEventListener("change", event => sortProducts(event.target.value));

    // Event delegation keeps product buttons working even after cards are reordered.
    $("#products")?.addEventListener("click", event => {
      const addButton = event.target.closest(".add");
      const quickButton = event.target.closest(".quick");
      if (addButton) addToCart(addButton.dataset.name);
      if (quickButton) openProduct(quickButton.dataset.name);
    });

    $("#cartItems")?.addEventListener("click", event => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const row = button.closest(".cart-row");
      const name = row?.dataset.cartName;
      const item = cart.find(entry => entry.name === name);
      if (!item) return;

      if (button.dataset.action === "increase") item.qty += 1;
      if (button.dataset.action === "decrease") item.qty -= 1;
      if (button.dataset.action === "remove" || item.qty <= 0) {
        cart = cart.filter(entry => entry.name !== name);
      }
      saveCart();
      renderCart();
    });

    $("#modalAdd")?.addEventListener("click", () => {
      if (activeProduct) addToCart(activeProduct);
      closeProduct();
    });
    $("#closeModal")?.addEventListener("click", closeProduct);
    $("#modal")?.addEventListener("click", event => {
      if (event.target === event.currentTarget) closeProduct();
    });

    $("#menuBtn")?.addEventListener("click", () => {
      const nav = $("#mobileNav");
      if (!nav) return;
      nav.classList.toggle("open");
      $("#menuBtn")?.setAttribute("aria-expanded", String(nav.classList.contains("open")));
    });
    $$(".mobile-nav a").forEach(link => link.addEventListener("click", () => {
      $("#mobileNav")?.classList.remove("open");
      $("#menuBtn")?.setAttribute("aria-expanded", "false");
    }));

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeCart();
        closeProduct();
        $("#mobileNav")?.classList.remove("open");
      }
    });

    renderCart();
    applyFilters();

    // Auto-scroll sengaja tidak dijalankan saat presentasi agar halaman tidak
    // bergerak sendiri ketika sedang menjelaskan atau mendemokan tombol.
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
