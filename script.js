/* =========================================================
   CARFUME STORE — 16 PRODUCTS
   Harga di bawah adalah harga contoh dan bisa diganti.
   ========================================================= */
const WHATSAPP_NUMBER = "6285150933867";
const WHATSAPP_TEMPLATE = "halo kakak aku mau pesen dong.....";

const products = [
  // 4 varian lama — dipertahankan
  {
    id: "rose-cloud", name: "Rose Cloud", price: 149000,
    categories: ["floral", "sweet"], categoryLabel: "FLORAL • SWEET",
    notes: "Rose · Peony · Vanilla",
    description: "Aroma floral yang lembut dengan sentuhan vanilla manis. Pilihan manis dan romantis untuk menemani hari.",
    image: "https://images.pexels.com/photos/19251919/pexels-photo-19251919.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "BEST SELLER"
  },
  {
    id: "lavender-muse", name: "Lavender Muse", price: 159000,
    categories: ["floral", "fresh"], categoryLabel: "FRESH • FLORAL",
    notes: "Lavender · Jasmine · Musk",
    description: "Perpaduan lavender dan jasmine yang airy dengan musk lembut, memberi kesan tenang dan clean.",
    image: "https://images.pexels.com/photos/8166624/pexels-photo-8166624.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: ""
  },
  {
    id: "vanilla-kiss", name: "Vanilla Kiss", price: 169000,
    categories: ["sweet"], categoryLabel: "SWEET • WARM",
    notes: "Vanilla · Amber · Tonka",
    description: "Aroma vanilla creamy dengan amber hangat dan tonka yang cozy. Cocok untuk kamu yang menyukai wangi manis.",
    image: "https://images.pexels.com/photos/17941998/pexels-photo-17941998.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: ""
  },
  {
    id: "muse-noir", name: "Muse Noir", price: 179000,
    categories: ["fresh", "woody"], categoryLabel: "WOODY • CLEAN",
    notes: "Sandalwood · Musk · Bergamot",
    description: "Karakter woody yang modern dengan bergamot segar dan musk yang bersih. Terasa sleek dan elegan.",
    image: "https://images.pexels.com/photos/36833975/pexels-photo-36833975.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: ""
  },

  // 12 varian baru
  {
    id: "berry-blush", name: "Berry Blush", price: 135000,
    categories: ["sweet", "floral"], categoryLabel: "SWEET • FLORAL",
    notes: "Red Berry · Peony · Soft Musk",
    description: "Wangi berry yang juicy berpadu dengan peony dan musk lembut. Ceria, manis, dan playful.",
    image: "https://images.pexels.com/photos/9957569/pexels-photo-9957569.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "citrus-bloom", name: "Citrus Bloom", price: 129000,
    categories: ["fresh", "floral"], categoryLabel: "FRESH • FLORAL",
    notes: "Mandarin · Neroli · White Tea",
    description: "Citrus cerah yang segar dibuka dengan mandarin, lalu melembut menjadi aroma neroli dan white tea.",
    image: "https://images.pexels.com/photos/16569792/pexels-photo-16569792.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "ocean-muse", name: "Ocean Muse", price: 139000,
    categories: ["fresh"], categoryLabel: "FRESH • AQUATIC",
    notes: "Sea Salt · Water Lily · White Musk",
    description: "Aroma aquatic yang ringan seperti udara laut, dengan water lily dan white musk yang bersih.",
    image: "https://images.pexels.com/photos/11705153/pexels-photo-11705153.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "jasmine-veil", name: "Jasmine Veil", price: 149000,
    categories: ["floral"], categoryLabel: "FLORAL",
    notes: "Jasmine · Orange Blossom · Musk",
    description: "Jasmine yang lembut dan anggun bertemu orange blossom serta musk. Floral klasik dengan sentuhan modern.",
    image: "https://images.pexels.com/photos/35432547/pexels-photo-35432547.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "peach-petal", name: "Peach Petal", price: 139000,
    categories: ["sweet", "floral"], categoryLabel: "SWEET • FLORAL",
    notes: "Peach · Osmanthus · Vanilla",
    description: "Peach yang juicy berpadu dengan osmanthus floral dan vanilla lembut. Kesan fruity yang soft dan cheerful.",
    image: "https://images.pexels.com/photos/27357173/pexels-photo-27357173.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "midnight-oud", name: "Midnight Oud", price: 189000,
    categories: ["woody"], categoryLabel: "WOODY • AMBER",
    notes: "Oud · Amber · Patchouli",
    description: "Karakter woody yang dalam dengan oud, amber, dan patchouli. Cocok untuk suasana malam dan tampilan yang bold.",
    image: "https://images.pexels.com/photos/8361524/pexels-photo-8361524.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "sakura-dream", name: "Sakura Dream", price: 159000,
    categories: ["floral", "fresh"], categoryLabel: "FLORAL • FRESH",
    notes: "Cherry Blossom · Pear · Clean Musk",
    description: "Nuansa cherry blossom dan pear yang airy, diakhiri clean musk. Lembut, fresh, dan sedikit powdery.",
    image: "https://images.pexels.com/photos/7796498/pexels-photo-7796498.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "amber-glow", name: "Amber Glow", price: 179000,
    categories: ["woody", "sweet"], categoryLabel: "WOODY • SWEET",
    notes: "Amber · Tonka · Sandalwood",
    description: "Amber hangat dan tonka creamy menyatu dengan sandalwood. Memberi kesan cozy, smooth, dan sophisticated.",
    image: "https://images.pexels.com/photos/11482469/pexels-photo-11482469.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "green-tea-whisper", name: "Green Tea Whisper", price: 129000,
    categories: ["fresh"], categoryLabel: "FRESH • GREEN",
    notes: "Green Tea · Cucumber · Musk",
    description: "Green tea yang crisp berpadu dengan cucumber dan musk. Ringan, bersih, dan cocok untuk daily scent.",
    image: "https://images.pexels.com/photos/12538232/pexels-photo-12538232.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "caramel-haze", name: "Caramel Haze", price: 145000,
    categories: ["sweet"], categoryLabel: "SWEET • GOURMAND",
    notes: "Caramel · Praline · Vanilla",
    description: "Caramel lembut dan praline yang manis berpadu dengan vanilla. Gourmand yang hangat dan comforting.",
    image: "https://images.pexels.com/photos/7247803/pexels-photo-7247803.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "velvet-orchid", name: "Velvet Orchid", price: 169000,
    categories: ["floral", "woody"], categoryLabel: "FLORAL • WOODY",
    notes: "Orchid · Plum · Cashmere Wood",
    description: "Orchid floral yang kaya berpadu dengan plum dan cashmere wood. Terasa velvety dan elegan.",
    image: "https://images.pexels.com/photos/30970926/pexels-photo-30970926.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  },
  {
    id: "coconut-milk", name: "Coconut Milk", price: 139000,
    categories: ["sweet", "woody"], categoryLabel: "SWEET • WOODY",
    notes: "Coconut Milk · Vanilla · Sandalwood",
    description: "Coconut milk yang creamy bertemu vanilla dan sandalwood. Lembut, milky, dan terasa santai.",
    image: "https://images.pexels.com/photos/8167961/pexels-photo-8167961.jpeg?auto=compress&cs=tinysrgb&w=1000",
    badge: "NEW"
  }
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const formatMoney = (amount) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(amount);

let cart = [];
try {
  const stored = JSON.parse(localStorage.getItem("carfumeCart") || "[]");
  cart = Array.isArray(stored) ? stored.filter(item => item && typeof item.name === "string" && Number(item.price) > 0 && Number(item.qty) > 0) : [];
} catch {
  cart = [];
}
let activeFilter = "all";
let activeQuickProduct = null;

function saveCart() {
  localStorage.setItem("carfumeCart", JSON.stringify(cart));
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1900);
}

function getVisibleProducts() {
  const query = $("#searchInput").value.trim().toLowerCase();
  let visible = products.filter(product => {
    const matchesFilter = activeFilter === "all" || product.categories.includes(activeFilter);
    const searchable = `${product.name} ${product.notes} ${product.categoryLabel} ${product.description}`.toLowerCase();
    const matchesSearch = !query || searchable.includes(query);
    return matchesFilter && matchesSearch;
  });

  const sortMode = $("#sort").value;
  if (sortMode === "low") visible.sort((a, b) => a.price - b.price);
  if (sortMode === "high") visible.sort((a, b) => b.price - a.price);
  if (sortMode === "az") visible.sort((a, b) => a.name.localeCompare(b.name, "id"));
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  const grid = $("#products");
  grid.innerHTML = visible.map(product => `
    <article class="product" data-product-id="${product.id}">
      <div class="product-photo">
        ${product.badge ? `<span>${product.badge}</span>` : ""}
        <img src="${product.image}" alt="Foto referensi parfum ${product.name}" loading="lazy"
          onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback')">
        <button class="quick" type="button" data-quick="${product.id}">Quick view</button>
      </div>
      <div class="info">
        <p>${product.categoryLabel}</p>
        <h3>${product.name}</h3>
        <small>${product.notes}</small>
        <div><strong>${formatMoney(product.price)}</strong><button class="add" type="button" data-add="${product.id}" aria-label="Tambah ${product.name} ke keranjang">+</button></div>
      </div>
    </article>
  `).join("");
  $("#noResult").style.display = visible.length ? "none" : "block";
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  $("#cartCount").textContent = totalQty;
  $("#cartCountLabel").textContent = `(${totalQty})`;
  $("#total").textContent = formatMoney(totalPrice);

  const cartItems = $("#cartItems");
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty">Keranjang kamu masih kosong ♡<br>Yuk, temukan aroma favoritmu.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row" data-cart-name="${item.name}">
      <div class="cart-row-main"><h4>${item.name}</h4><p>${formatMoney(item.price)} / item</p><b>${formatMoney(item.price * item.qty)}</b></div>
      <div class="cart-row-actions">
        <div class="qty-control">
          <button type="button" data-qty="-1" data-name="${item.name}" aria-label="Kurangi ${item.name}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-qty="1" data-name="${item.name}" aria-label="Tambah ${item.name}">+</button>
        </div>
        <button class="remove" type="button" data-remove="${item.name}">Hapus</button>
      </div>
    </div>
  `).join("");
}

function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);
  if (existing) existing.qty += 1;
  else cart.push({ name: product.name, price: product.price, qty: 1 });
  saveCart();
  renderCart();
  showToast(`${product.name} masuk ke bag ♡`);
}

function changeQuantity(name, amount) {
  const item = cart.find(entry => entry.name === name);
  if (!item) return;
  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter(entry => entry.name !== name);
  saveCart();
  renderCart();
}

function openCart() {
  $("#cart").classList.add("open");
  $("#cart").setAttribute("aria-hidden", "false");
  $("#overlay").classList.add("show");
}

function closeCart() {
  $("#cart").classList.remove("open");
  $("#cart").setAttribute("aria-hidden", "true");
  $("#overlay").classList.remove("show");
}

function openQuickView(product) {
  activeQuickProduct = product;
  $("#modalImg").src = product.image;
  $("#modalImg").alt = `Foto referensi parfum ${product.name}`;
  $("#modalCategory").textContent = product.categoryLabel;
  $("#modalName").textContent = product.name;
  $("#modalNotes").textContent = `Scent notes: ${product.notes}`;
  $("#modalDescription").textContent = product.description;
  $("#modalPrice").textContent = formatMoney(product.price);
  $("#modal").classList.add("show");
}

function closeQuickView() {
  $("#modal").classList.remove("show");
  activeQuickProduct = null;
}

// Event delegation untuk semua kartu produk yang dirender secara dinamis.
$("#products").addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const quickButton = event.target.closest("[data-quick]");
  if (addButton) {
    const product = products.find(item => item.id === addButton.dataset.add);
    if (product) addToCart(product);
  }
  if (quickButton) {
    const product = products.find(item => item.id === quickButton.dataset.quick);
    if (product) openQuickView(product);
  }
});

// Search, filter, dan sorting bekerja pada seluruh 16 varian.
$("#searchBtn").addEventListener("click", () => {
  $("#searchbar").classList.toggle("open");
  if ($("#searchbar").classList.contains("open")) $("#searchInput").focus();
});
$("#clearSearch").addEventListener("click", () => {
  $("#searchInput").value = "";
  renderProducts();
  $("#searchInput").focus();
});
$("#searchInput").addEventListener("input", renderProducts);
$("#sort").addEventListener("change", renderProducts);
$$(".filter").forEach(button => button.addEventListener("click", () => {
  $$(".filter").forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  activeFilter = button.dataset.filter;
  renderProducts();
}));

// Keranjang dan checkout WhatsApp.
$("#cartBtn").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
$("#cartItems").addEventListener("click", event => {
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (qtyButton) changeQuantity(qtyButton.dataset.name, Number(qtyButton.dataset.qty));
  if (removeButton) {
    cart = cart.filter(item => item.name !== removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
});

$("#checkout").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Bag kamu masih kosong ♡");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const lines = cart.map(item => `• ${item.name} x${item.qty} — ${formatMoney(item.price * item.qty)}`);
  const message = `${WHATSAPP_TEMPLATE}\n\n${lines.join("\n")}\n\nTotal: ${formatMoney(total)}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

// Quick view modal.
$("#closeModal").addEventListener("click", closeQuickView);
$("#modal").addEventListener("click", event => {
  if (event.target === $("#modal")) closeQuickView();
});
$("#modalAdd").addEventListener("click", () => {
  if (!activeQuickProduct) return;
  addToCart(activeQuickProduct);
  closeQuickView();
});

// Mobile navigation.
$("#menuBtn").addEventListener("click", () => {
  const nav = $("#mobileNav");
  const isOpen = nav.classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", String(isOpen));
});
$$("#mobileNav a").forEach(link => link.addEventListener("click", () => {
  $("#mobileNav").classList.remove("open");
  $("#menuBtn").setAttribute("aria-expanded", "false");
}));

// Back-to-top button.
window.addEventListener("scroll", () => {
  $("#backTop").classList.toggle("show", window.scrollY > 480);
}, { passive: true });
$("#backTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

renderProducts();
renderCart();

/* =========================================================
   AUTO-SCROLL
   - Start after 2 seconds without user activity.
   - Slow continuous scroll to the bottom.
   - Jump to top and repeat while idle.
   - Any manual interaction pauses it and restarts the idle timer.
   ========================================================= */
(function setupAutoScroll() {
  const IDLE_MS = 2000;
  const SPEED_PX_PER_SECOND = 26;
  const TOP_PAUSE_MS = 300;
  const BOTTOM_GAP = 3;

  let idleTimer = null;
  let topTimer = null;
  let frameId = null;
  let isRunning = false;
  let lastActivity = Date.now();
  let lastFrameTime = 0;
  let expectedAutoY = null;
  let originalScrollBehavior = "";

  const getY = () => window.scrollY || window.pageYOffset || 0;
  const getMaxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const hasOpenPanel = () => $("#cart").classList.contains("open") || $("#modal").classList.contains("show");

  function stopAutoScroll() {
    isRunning = false;
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    lastFrameTime = 0;
    document.documentElement.style.scrollBehavior = originalScrollBehavior;
  }

  function scheduleIdleStart() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (Date.now() - lastActivity >= IDLE_MS && !document.hidden && !hasOpenPanel()) {
        startAutoScroll();
      }
    }, IDLE_MS);
  }

  function setAutoPosition(y) {
    expectedAutoY = y;
    window.scrollTo({ top: y, left: 0, behavior: "auto" });
  }

  function startAutoScroll() {
    if (isRunning || document.hidden || hasOpenPanel() || getMaxY() <= 0) return;
    clearTimeout(topTimer);
    originalScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    isRunning = true;
    lastFrameTime = 0;
    frameId = requestAnimationFrame(step);
  }

  function step(timestamp) {
    if (!isRunning) return;
    if (document.hidden || hasOpenPanel()) {
      stopAutoScroll();
      scheduleIdleStart();
      return;
    }
    if (Date.now() - lastActivity < IDLE_MS) {
      stopAutoScroll();
      scheduleIdleStart();
      return;
    }

    if (!lastFrameTime) lastFrameTime = timestamp;
    const delta = Math.min(timestamp - lastFrameTime, 40);
    lastFrameTime = timestamp;

    const maxY = getMaxY();
    const currentY = getY();
    if (currentY >= maxY - BOTTOM_GAP) {
      stopAutoScroll();
      // Paksa perilaku "auto" agar kembali ke atas tanpa animasi smooth dari CSS.
      document.documentElement.style.scrollBehavior = "auto";
      setAutoPosition(0);
      topTimer = setTimeout(() => {
        document.documentElement.style.scrollBehavior = originalScrollBehavior;
        if (Date.now() - lastActivity >= IDLE_MS && !document.hidden && !hasOpenPanel()) startAutoScroll();
        else scheduleIdleStart();
      }, TOP_PAUSE_MS);
      return;
    }

    const nextY = Math.min(currentY + (SPEED_PX_PER_SECOND * delta / 1000), maxY);
    setAutoPosition(nextY);
    frameId = requestAnimationFrame(step);
  }

  function registerActivity() {
    lastActivity = Date.now();
    clearTimeout(topTimer);
    stopAutoScroll();
    scheduleIdleStart();
  }

  // Pointer movement and ordinary interactions count as activity.
  ["pointermove", "pointerdown", "click", "wheel", "touchstart", "touchmove", "keydown", "input", "change"].forEach(type => {
    window.addEventListener(type, registerActivity, { passive: true });
  });

  // Scroll events generated by this script are ignored; real user scrolls pause it.
  window.addEventListener("scroll", () => {
    const currentY = getY();
    // Scroll event yang posisinya sesuai target programatis berasal dari auto-scroll.
    if (expectedAutoY !== null && Math.abs(currentY - expectedAutoY) <= 2) {
      expectedAutoY = currentY;
      return;
    }
    // Perubahan posisi lainnya termasuk drag scrollbar/manual scroll.
    expectedAutoY = null;
    registerActivity();
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(idleTimer);
      clearTimeout(topTimer);
      stopAutoScroll();
    } else {
      lastActivity = Date.now();
      scheduleIdleStart();
    }
  });

  window.addEventListener("resize", () => {
    if (getMaxY() <= 0) stopAutoScroll();
  }, { passive: true });

  lastActivity = Date.now();
  scheduleIdleStart();
})();
