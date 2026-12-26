/**
 * BloomCart — Floral & Gift Boutique
 * Vanilla JavaScript demonstrating:
 * - Dynamic product card rendering via CSS Grid
 * - Live search input & category tab filtering
 * - Persistent shopping cart with badge counter, steppers & subtotal
 * - Accessible slide-over cart drawer with Escape close
 */

document.addEventListener("DOMContentLoaded", () => {
  const PRODUCTS = [
    {
      id: "blush-garden-roses",
      name: "Blush Garden Roses",
      category: "Fresh Bouquets",
      price: 68,
      rating: 4.9,
      reviews: 124,
      image: "images/roses-peonies.jpg",
      alt: "Blush pink garden roses and ivory peonies in a stoneware vase",
      note: "Soft pink garden roses, creamy peonies, and fresh eucalyptus.",
    },
    {
      id: "dried-lavender-bundle",
      name: "Dried Lavender Bundle",
      category: "Dried Stems",
      price: 42,
      rating: 4.8,
      reviews: 89,
      image: "images/dried-lavender.jpg",
      alt: "Dried lavender stems with preserved eucalyptus and bunny tails",
      note: "Fragrant lavender, preserved eucalyptus, and golden bunny tails.",
    },
    {
      id: "white-phalaenopsis-orchid",
      name: "White Studio Orchid",
      category: "Potted Plants",
      price: 76,
      rating: 4.9,
      reviews: 67,
      image: "images/orchid-ceramic.jpg",
      alt: "White phalaenopsis orchid in a matte speckled ceramic pot",
      note: "Double-stem white orchid potted in speckled matte stoneware.",
    },
    {
      id: "sunflower-meadow-pitcher",
      name: "Sunflower Meadow",
      category: "Fresh Bouquets",
      price: 54,
      rating: 4.7,
      reviews: 95,
      image: "images/sunflower-meadow.jpg",
      alt: "Seasonal bouquet of sunflowers, chamomile daisies, and greenery",
      note: "Bright sunflowers, chamomile daisies, and yellow craspedia.",
    },
    {
      id: "botanical-gift-hamper",
      name: "Linen Gift Hamper",
      category: "Gift Boxes",
      price: 88,
      rating: 5.0,
      reviews: 54,
      image: "images/gift-hamper.jpg",
      alt: "Curated gift box with amber soy candle, dried mini roses, and note card",
      note: "Amber soy candle, dried mini roses, linen ribbon, and note card.",
    },
    {
      id: "atelier-signature-vase",
      name: "Atelier Ranunculus Vase",
      category: "Fresh Bouquets",
      price: 92,
      rating: 4.9,
      reviews: 41,
      image: "images/hero.jpg",
      alt: "Lush bouquet of garden roses and white ranunculus in a cream ceramic vase",
      note: "Garden roses, white ranunculus, and trailing greens with ceramic vase.",
    },
  ];

  const FREE_DELIVERY_THRESHOLD = 75;
  const CART_KEY = "bloomcart-items";

  const productGrid = document.getElementById("productGrid");
  const resultsCount = document.getElementById("resultsCount");
  const searchInput = document.getElementById("searchInput");
  const searchForm = document.getElementById("searchForm");
  const filterButtons = document.querySelectorAll(".filter-btn");

  const cartToggle = document.getElementById("cartToggle");
  const cartClose = document.getElementById("cartClose");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsEl = document.getElementById("cartItems");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const shippingNoteEl = document.getElementById("shippingNote");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const orderConfirmEl = document.getElementById("orderConfirm");
  const toastEl = document.getElementById("toast");

  let activeCategory = "All";
  let searchQuery = "";
  let cart = loadCart();
  let toastTimer = null;

  /* ---------------- Helpers ---------------- */

  function formatMoney(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2000);
  }

  /* ---------------- Product Rendering ---------------- */

  function getFilteredProducts() {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.note.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }

  function renderProducts() {
    const list = getFilteredProducts();
    resultsCount.textContent = `${list.length} ${list.length === 1 ? "arrangement" : "arrangements"}`;
    productGrid.innerHTML = "";

    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No bouquets match your search. Try clearing the search or choosing another category.";
      productGrid.appendChild(empty);
      return;
    }

    list.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="card-media">
          <img src="${product.image}" alt="${product.alt}" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="card-category">${product.category}</span>
            <span class="card-rating" aria-label="Rated ${product.rating} out of 5 from ${product.reviews} reviews">
              <span class="star-glyph" aria-hidden="true">★</span>
              ${product.rating.toFixed(1)} (${product.reviews})
            </span>
          </div>
          <h3 class="card-title">${product.name}</h3>
          <p class="card-note">${product.note}</p>
          <div class="card-footer">
            <span class="card-price">${formatMoney(product.price)}</span>
            <button type="button" class="add-btn" data-add-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      `;
      productGrid.appendChild(card);
    });
  }

  /* ---------------- Cart Operations ---------------- */

  function addToCart(productId) {
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }
    saveCart();
    renderCart();

    cartBadge.classList.remove("bump");
    void cartBadge.offsetWidth;
    cartBadge.classList.add("bump");
    setTimeout(() => cartBadge.classList.remove("bump"), 220);

    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) showToast(`Added ${product.name} to cart`);
    orderConfirmEl.hidden = true;
  }

  function updateQty(productId, delta) {
    const item = cart.find((entry) => entry.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((entry) => entry.id !== productId);
    }
    saveCart();
    renderCart();
  }

  function removeItem(productId) {
    cart = cart.filter((entry) => entry.id !== productId);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = String(totalCount);

    let subtotal = 0;
    cartItemsEl.innerHTML = "";

    if (!cart.length) {
      const empty = document.createElement("p");
      empty.className = "cart-empty";
      empty.textContent = "Your shopping bag is currently empty.";
      cartItemsEl.appendChild(empty);
    } else {
      cart.forEach((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return;
        subtotal += product.price * entry.qty;

        const row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = `
          <img class="cart-thumb" src="${product.image}" alt="${product.alt}" />
          <div class="cart-info">
            <h4>${product.name}</h4>
            <div class="cart-price-sm">${formatMoney(product.price)} each</div>
            <div class="cart-controls">
              <div class="qty-stepper">
                <button type="button" data-dec-id="${product.id}" aria-label="Decrease quantity of ${product.name}">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-inc-id="${product.id}" aria-label="Increase quantity of ${product.name}">+</button>
              </div>
              <button type="button" class="remove-btn" data-remove-id="${product.id}">Remove</button>
            </div>
          </div>
        `;
        cartItemsEl.appendChild(row);
      });
    }

    cartSubtotalEl.textContent = formatMoney(subtotal);

    const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
    if (subtotal === 0) {
      shippingNoteEl.textContent = `Free local delivery on orders over ${formatMoney(FREE_DELIVERY_THRESHOLD)}.`;
    } else if (remaining > 0) {
      shippingNoteEl.textContent = `Add ${formatMoney(remaining)} more for free local delivery.`;
    } else {
      shippingNoteEl.textContent = "You unlocked free local delivery.";
    }

    checkoutBtn.disabled = cart.length === 0;
  }

  /* ---------------- Drawer Toggle ---------------- */

  function openCart() {
    cartBackdrop.hidden = false;
    requestAnimationFrame(() => {
      cartBackdrop.classList.add("is-open");
      cartDrawer.classList.add("is-open");
    });
    cartDrawer.setAttribute("aria-hidden", "false");
    cartToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
    cartClose.focus();
  }

  function closeCart() {
    if (!cartDrawer.classList.contains("is-open")) return;
    cartBackdrop.classList.remove("is-open");
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      if (!cartDrawer.classList.contains("is-open")) {
        cartBackdrop.hidden = true;
      }
    }, 240);
    cartToggle.focus();
  }

  /* ---------------- Events ---------------- */

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      filterButtons.forEach((el) => {
        const isActive = el === btn;
        el.classList.toggle("active", isActive);
        el.setAttribute("aria-selected", String(isActive));
      });
      renderProducts();
    });
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
  });

  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderProducts();
  });

  productGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.getAttribute("data-add-id"));
    }
  });

  cartItemsEl.addEventListener("click", (event) => {
    const inc = event.target.closest("[data-inc-id]");
    const dec = event.target.closest("[data-dec-id]");
    const rem = event.target.closest("[data-remove-id]");

    if (inc) updateQty(inc.getAttribute("data-inc-id"), 1);
    else if (dec) updateQty(dec.getAttribute("data-dec-id"), -1);
    else if (rem) removeItem(rem.getAttribute("data-remove-id"));
  });

  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
  });

  checkoutBtn.addEventListener("click", () => {
    if (!cart.length) return;
    const orderNum = `BC-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = cart.reduce((sum, item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
    cart = [];
    saveCart();
    renderCart();
    orderConfirmEl.textContent = `Demo Order #${orderNum} confirmed (${formatMoney(total)}). Thank you for visiting BloomCart!`;
    orderConfirmEl.hidden = false;
  });

  // Initial draw
  renderProducts();
  renderCart();
});
