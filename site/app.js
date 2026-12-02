(function () {
  "use strict";

  const CART_KEY = "swarmshop-cart";
  const money = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
  const byId = Object.fromEntries(window.PRODUCTS.map((p) => [p.id, p]));
  const $ = (id) => document.getElementById(id);

  let cart = load();

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      return Object.fromEntries(Object.entries(raw).filter(
        ([id, q]) => Object.hasOwn(byId, id) && Number.isInteger(q) && q > 0 && q <= 99));
    } catch (_) {
      return {};
    }
  }

  function save() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) { /* private mode */ }
  }

  function renderProducts() {
    const n = window.PRODUCTS.length;
    $("product-count").textContent = `${n} ${n === 1 ? "item" : "items"}`;
    $("product-grid").innerHTML = window.PRODUCTS.map((p) => `
      <article class="card" data-product="${p.id}">
        <div class="card-art">${p.art}</div>
        <div class="card-body">
          <h3><a class="card-link" href="#/product/${p.id}">${p.name}</a></h3>
          <p>${p.description}</p>
          <div class="card-foot">
            <span class="price">${money.format(p.price)}</span>
            <button class="btn btn-primary" data-add="${p.id}">Add to cart</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderDetail(p) {
    $("detail-body").innerHTML = `
      <a class="back" href="#products">&larr; All products</a>
      <div class="detail-grid">
        <div class="card-art detail-art">${p.art}</div>
        <div class="detail-info">
          <p class="kicker">Giant Swarm swag</p>
          <h2>${p.name}</h2>
          <p class="price">${money.format(p.price)}</p>
          <p>${p.description}</p>
          <p class="detail-meta">Item no. ${p.id} · Demo item: nothing is charged, nothing is shipped.</p>
          <div class="detail-actions">
            <button class="btn btn-cta" data-buy="${p.id}">Buy now</button>
            <button class="btn btn-primary" data-add="${p.id}">Add to cart</button>
          </div>
        </div>
      </div>`;
  }

  function route() {
    const m = location.hash.match(/^#\/product\/([\w-]+)$/);
    const p = m && Object.hasOwn(byId, m[1]) ? byId[m[1]] : null;
    if (p) renderDetail(p);
    $("detail").hidden = !p;
    $("products").hidden = !!p;
    document.title = p ? `${p.name} · SwarmShop` : "SwarmShop";
    if (p) window.scrollTo(0, 0);
  }

  function renderCart() {
    const ids = Object.keys(cart);
    const count = ids.reduce((n, id) => n + cart[id], 0);
    const total = ids.reduce((s, id) => s + cart[id] * byId[id].price, 0);

    $("cart-count").textContent = count;
    $("cart-total").textContent = money.format(total);
    $("checkout").disabled = count === 0;
    $("cart-lines").innerHTML = ids.length === 0
      ? `<li class="empty">Your cart is empty. The swarm is waiting.</li>`
      : ids.map((id) => `
        <li>
          <div>
            <div class="line-name">${byId[id].name}</div>
            <div>${money.format(byId[id].price * cart[id])}</div>
          </div>
          <div class="qty">
            <button data-dec="${id}" aria-label="One less ${byId[id].name}">−</button>
            <span>${cart[id]}</span>
            <button data-inc="${id}" aria-label="One more ${byId[id].name}">+</button>
          </div>
        </li>`).join("");
  }

  function change(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    save();
    renderCart();
  }

  let toastTimer;
  function toast(text) {
    const t = $("toast");
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2500);
  }

  function openCart(open) {
    $("cart").hidden = !open;
    $("drawer-backdrop").hidden = !open;
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-product]");
    if (card && !e.target.closest("button, a")) location.hash = `#/product/${card.dataset.product}`;
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.add) { change(t.dataset.add, 1); toast(`${byId[t.dataset.add].name} added to cart`); }
    if (t.dataset.buy) toast(`Order placed: ${byId[t.dataset.buy].name}! (Demo: nothing is charged or shipped.)`);
    if (t.dataset.inc) change(t.dataset.inc, 1);
    if (t.dataset.dec) change(t.dataset.dec, -1);
  });
  $("cart-open").addEventListener("click", () => openCart(true));
  $("cart-close").addEventListener("click", () => openCart(false));
  $("drawer-backdrop").addEventListener("click", () => openCart(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") openCart(false); });
  $("checkout").addEventListener("click", () => {
    cart = {};
    save();
    renderCart();
    openCart(false);
    toast("Order placed! (Demo: nothing is charged or shipped.)");
  });

  // version.json is written by the Helm chart, so the footer shows what is rolled out.
  fetch("version.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((v) => { if (v && v.version) $("version").textContent = `version ${v.version.split("+")[0]}`; })
    .catch(() => {});

  window.addEventListener("hashchange", route);
  renderProducts();
  renderCart();
  route();
})();
