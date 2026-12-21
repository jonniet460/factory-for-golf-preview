/* Factory for Golf: shared layout (top bar, header + mega menu, mobile menu, cart sheet, wishlist, footer, loader). */
(function () {
  const P = window.FG_PRODUCTS || [];
  const IMG = "assets/img/";
  const FREE_SHIP = 50; // placeholder threshold: confirm with client
  const gbp = n => "£" + Number(n).toFixed(2).replace(/\.00$/, "");
  const $ = (s, r = document) => r.querySelector(s);
  const byHandle = h => P.find(p => p.handle === h);
  window.FG = { P, IMG, gbp, byHandle };

  const LOGO = `<svg viewBox="0 0 100 92.1" aria-hidden="true"><path fill="currentColor" d="M67.07 92.10C66.87 92.08 66.16 92.04 65.49 92C63.02 91.85 58.57 91.02 56.56 90.33C54.19 89.51 51.64 88.23 48.86 86.47C46.28 84.83 42.87 81.52 41.12 78.96C40.71 78.35 40.15 77.53 39.87 77.13C39.60 76.73 39.14 75.93 38.85 75.34C38.55 74.75 38.02 73.76 37.67 73.13C36.29 70.67 35.62 68.45 35.22 65.12C34.63 60.27 35.17 55.74 36.81 51.64C38.02 48.65 36.33 46.94 32.66 47.45C31.72 47.58 31.09 47.61 26.05 47.76C24.95 47.79 23.79 47.77 22.63 47.72C20.20 47.60 19.67 47.69 18.96 48.35C18.27 49 18.14 49.68 18.31 52C18.40 53.36 18.42 54.67 18.41 60.56C18.41 65.14 18.43 68.07 18.48 69.15C18.54 70.27 18.55 71.83 18.52 74.03C18.46 77.95 18.52 78.34 19.30 79.67C20.15 81.11 21.18 81.72 23.89 82.43C25.08 82.73 25.57 82.97 25.96 83.40C26.57 84.07 26.52 84.80 25.84 85.41C25.29 85.89 25.08 85.93 23.19 85.89C16.83 85.76 5.36 85.90 3.76 86.12C1.42 86.45 0.01 85.82 0 84.46C-0 83.29 0.77 82.76 3.38 82.13C6.87 81.30 8.57 78.56 8.20 74.36C8.14 73.66 8.11 69.24 8.09 57.26C8.07 48.37 8.04 38.36 8.02 35.01C7.99 30.66 8.01 28.02 8.07 25.74C8.24 19.92 8.21 19.33 7.68 18.27C7.03 16.96 5.23 15.82 3.19 15.39C1 14.94 0.25 14.40 0.24 13.27C0.23 11.79 1.64 11.20 4.33 11.56C5.92 11.77 14.91 11.88 21.47 11.77C24.02 11.72 29.83 11.68 34.38 11.66C42.08 11.63 42.72 11.62 43.85 11.50C44.54 11.42 45.84 11.34 46.88 11.32C50.79 11.22 51.07 11.54 51.71 17C51.81 17.79 52.02 19.33 52.19 20.42C52.77 24.12 52.65 25.22 51.63 25.65C50.49 26.13 49.61 25.24 49.03 22.99C48.51 21 48.19 20.34 47.18 19.13C45.85 17.54 44.17 16.65 41.94 16.37C40.10 16.13 39.38 16.12 31.66 16.20C25.91 16.26 23.69 16.26 22.35 16.20C18.37 16.03 18.09 16.43 18.38 21.97C18.58 25.77 18.48 33.75 18.17 38.27C17.99 41 18.09 41.86 18.71 42.52C19.45 43.34 19.81 43.37 24.40 43.07C26.96 42.91 34.35 42.93 35.95 43.11C38.84 43.43 39.63 43.11 41.41 40.91C45.01 36.44 46.35 35.29 49.68 33.80C50.35 33.50 51.13 33.14 51.41 33C53.66 31.87 55.08 31.80 55.63 32.79C56.08 33.58 55.69 34.33 54.03 35.85C50.72 38.88 48.08 43.61 46.71 48.96C45.90 52.09 45.77 53.05 45.70 56.28C45.67 57.65 45.62 59.14 45.59 59.60C45.55 60.36 45.60 62.13 45.77 65.32C45.88 67.34 45.93 67.60 47.04 71.06C48.36 75.23 50.98 79.41 53.78 81.83C56.50 84.17 59.40 85.77 62.12 86.42C64.56 87.01 70.35 87.14 72.67 86.65C77.58 85.63 79.05 84.92 82.85 81.80C84.82 80.18 84.98 79.81 84.96 76.71C84.95 75.67 84.99 74.15 85.05 73.15C85.28 69.51 84.96 68.64 82.90 67.23C81.42 66.22 80.59 65.97 78.36 65.86C75.76 65.72 74.71 65.13 74.71 63.81C74.71 62.35 76.06 61.80 78.78 62.16C79.61 62.27 80.21 62.30 81.50 62.30C82.42 62.30 84.18 62.36 85.45 62.44C88.02 62.60 89.09 62.59 91.36 62.36C92.14 62.29 93.47 62.20 94.32 62.16C95.17 62.13 96.15 62.05 96.51 61.99C98.71 61.62 100.11 62.34 99.98 63.79C99.90 64.64 99.44 65.10 97.99 65.75C96.31 66.51 95.28 67.58 94.75 69.10C94.44 70.01 94.41 70.53 94.43 74.63C94.45 79.76 94.50 79.60 92.05 81.71C87.21 85.86 82.77 88.72 79.84 89.58C79.19 89.77 78.09 90.12 77.39 90.36C73.99 91.50 69.48 92.26 67.07 92.10ZM58.10 69.08C56.85 68.94 56.11 68.18 56.32 67.24C56.45 66.65 56.73 66.33 57.80 65.55C59.02 64.68 59.50 64.06 59.77 63C60.05 61.92 60.21 57.95 60.09 55.22C60.03 53.95 59.99 49.77 59.97 42.54C59.95 33.93 59.93 31.41 59.84 30.07C59.70 27.77 59.64 21.06 59.74 19.29C59.91 16.21 59.66 6.93 59.33 3.93C59.12 1.99 59.25 1.27 59.96 0.64C60.93 -0.25 62.14 -0.19 64.15 0.83C65.90 1.72 66.38 1.94 67.48 2.35C68.09 2.58 69.32 3.07 70.23 3.43C71.13 3.79 72.50 4.30 73.27 4.57C74.04 4.83 75.10 5.23 75.62 5.45C77.67 6.32 78.56 6.66 79.40 6.89C79.88 7.02 81.11 7.40 82.12 7.73C84.05 8.36 85.32 8.71 87.13 9.10C88.47 9.39 88.66 9.45 89.06 9.65C90.11 10.18 90.41 11.07 89.78 11.78C89.31 12.32 88.79 12.49 86.91 12.70C86.23 12.78 84.87 13.01 83.89 13.21C82.90 13.41 81.56 13.67 80.91 13.78C79.50 14.02 78.90 14.18 77.37 14.71C76.73 14.94 75.11 15.44 73.77 15.83C70.33 16.83 70 16.95 68.78 17.58C68.19 17.89 67.04 18.47 66.22 18.88C63.82 20.06 63.12 20.94 63.11 22.82C63.09 24.74 63.28 39.22 63.34 40.09C63.56 43.60 63.61 46.42 63.67 58.74C63.69 63.15 64.07 64.02 66.47 65.20C68.50 66.21 69.13 67.01 68.62 68C68.20 68.81 67.65 68.95 64.74 68.95C63.02 68.95 61.36 69 59.07 69.11C58.80 69.12 58.36 69.11 58.10 69.08ZM92.31 54.73C91.51 54.44 90.93 53.69 90.28 52.10C88.35 47.39 86.46 45.06 82.43 42.39C79.85 40.69 75.58 39.35 71.63 39.01C69.44 38.82 68.64 38.47 68.15 37.49C67.54 36.26 68.24 35.01 69.70 34.74C70.90 34.52 74.06 35.05 78.86 36.29C82.63 37.27 84.33 37.95 89.59 40.59C93.17 42.40 93.56 43.07 93.89 48.08C93.97 49.42 94.07 50.02 94.40 51.27C94.81 52.85 94.77 53.68 94.25 54.29C93.81 54.80 93 54.99 92.31 54.73Z"/></svg>`;
  const ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5 5 19"/></svg>'
  };
  window.FG.LOGO = LOGO; window.FG.ICON = ICON;

  /* ---------- storage ---------- */
  const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  let cart = load("fg_cart"), wish = load("fg_wish");

  /* ---------- chrome ---------- */
  const feat = P.slice(0, 3).map(p => `<a href="product.html?p=${p.handle}"><img src="${IMG + p.images[0]}" alt=""><span class="u">${p.name} · ${p.colour}</span></a>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
  <div id="loader">${LOGO}</div>
  <div class="topbar u"><div class="msgs"><span class="on">Free UK delivery over ${gbp(FREE_SHIP)}</span><span>Premium golf caps, designed in the UK</span><span>Wholesale now open to golf shops & retailers</span></div></div>
  <header class="site">
    <nav class="main u">
      <div class="has-drop"><a href="shop.html" class="ul">Shop</a>
        <div class="mega">
          <div><h4 class="u">Shop</h4><ul><li><a class="ul" href="shop.html">Shop All</a></li><li><a class="ul" href="shop.html?c=rope">Rope Caps</a></li><li><a class="ul" href="shop.html?c=core">Core Collection</a></li><li><a class="ul" href="shop.html?c=trucker">Truckers</a></li><li><a class="ul" href="shop.html?c=limited">Limited Editions</a></li></ul></div>
          <div><h4 class="u">Factory for Golf</h4><ul><li><a class="ul" href="story.html">Our Story</a></li><li><a class="ul" href="wholesale.html">Wholesale</a></li><li><a class="ul" href="faq.html">FAQ</a></li><li><a class="ul" href="contact.html">Contact Us</a></li></ul></div>
          <div class="feat">${feat}</div>
        </div>
      </div>
      <a href="story.html" class="ul">Our Story</a>
      <a href="wholesale.html" class="ul">Wholesale</a>
    </nav>
    <a href="index.html" class="logo" aria-label="Factory for Golf home">${LOGO}<b>FACTORY FOR GOLF</b></a>
    <div class="icons">
      <button class="burger" aria-label="Menu" data-open-menu>${ICON.menu}</button>
      <a href="shop.html" class="hide-m" aria-label="Search">${ICON.search}</a>
      <button aria-label="Wishlist" data-open-wish class="hide-m" style="display:flex;align-items:center">${ICON.heart}<span class="count" data-wish-count>0</span></button>
      <button aria-label="Bag" data-open-cart style="display:flex;align-items:center">${ICON.bag}<span class="count" data-cart-count>0</span></button>
    </div>
  </header>
  <nav class="mmenu" aria-label="Mobile">
    <button class="close" data-close>${ICON.close}</button>
    <a href="index.html">Home</a><a href="shop.html">Shop All</a><a href="shop.html?c=rope">Rope Caps</a><a href="shop.html?c=limited">Limited Editions</a>
    <a href="story.html">Our Story</a><a href="wholesale.html">Wholesale</a><a href="faq.html">FAQ</a><a href="contact.html">Contact Us</a>
  </nav>
  <div class="scrim"></div>
  <aside class="sheet" id="cart" aria-label="Bag">
    <div class="hd"><span class="u">Your Bag (<span data-cart-count>0</span>)</span><button data-close>${ICON.close}</button></div>
    <div class="bd"></div>
    <div class="ft"></div>
  </aside>
  <aside class="sheet" id="wish" aria-label="Wishlist">
    <div class="hd"><span class="u">Wishlist (<span data-wish-count>0</span>)</span><button data-close>${ICON.close}</button></div>
    <div class="bd"></div>
  </aside>
  <div class="toast u"></div>`);

  document.body.insertAdjacentHTML("beforeend", `
  <footer class="site">
    <div class="cols">
      <div class="news"><p>Join the Factory. New drops, early access & members-only offers.</p>
        <form data-news><input type="email" required placeholder="Email address" aria-label="Email address"><button class="u">Sign up</button></form>
        <small>By signing up you agree to receive marketing emails. Unsubscribe any time. See our <a href="privacy.html" style="text-decoration:underline">Privacy Policy</a>.</small></div>
      <div><h4 class="u">Shop</h4><ul><li><a class="ul" href="shop.html">Shop All</a></li><li><a class="ul" href="shop.html?c=rope">Rope Caps</a></li><li><a class="ul" href="shop.html?c=core">Core Collection</a></li><li><a class="ul" href="shop.html?c=limited">Limited Editions</a></li></ul></div>
      <div><h4 class="u">Help</h4><ul><li><a class="ul" href="contact.html">Contact Us</a></li><li><a class="ul" href="faq.html">FAQ</a></li><li><a class="ul" href="delivery.html">Delivery Information</a></li><li><a class="ul" href="returns.html">Returns</a></li></ul></div>
      <div><h4 class="u">Company</h4><ul><li><a class="ul" href="story.html">Our Story</a></li><li><a class="ul" href="wholesale.html">Wholesale Enquiries</a></li><li><a class="ul" href="privacy.html">Privacy Policy</a></li><li><a class="ul" href="terms.html">Terms & Conditions</a></li></ul></div>
    </div>
    <svg class="big" viewBox="0 0 1000 70" aria-label="Factory for Golf"><text x="0" y="62" textLength="1000" lengthAdjust="spacingAndGlyphs" font-family="Inter Tight,Arial,sans-serif" font-weight="600" font-size="78" fill="currentColor">FACTORY FOR GOLF</text></svg>
    <div class="base u"><span>© ${new Date().getFullYear()} Factory for Golf</span><div class="social"><a class="ul" href="#">Instagram</a><a class="ul" href="#">TikTok</a></div><span>GBP £ · United Kingdom</span></div>
  </footer>`);

  document.documentElement.classList.add("fg-booted");
  /* ---------- loader + top bar ---------- */
  const hideLoader = () => $("#loader").classList.add("done");
  if (sessionStorage.getItem("fg_seen")) hideLoader(); else { sessionStorage.setItem("fg_seen", 1); window.addEventListener("load", () => setTimeout(hideLoader, 500)); setTimeout(hideLoader, 2500); }
  const msgs = [...document.querySelectorAll(".topbar .msgs span")]; let mi = 0;
  setInterval(() => { msgs[mi].classList.remove("on"); mi = (mi + 1) % msgs.length; msgs[mi].classList.add("on"); }, 4000);

  /* transparent header over hero */
  const head = $("header.site");
  const solid = () => head.classList.toggle("solid", window.scrollY > 40);
  if (document.body.classList.contains("over")) { window.addEventListener("scroll", solid, { passive: true }); solid(); head.addEventListener("mouseenter", () => head.classList.add("solid")); head.addEventListener("mouseleave", solid); }

  /* ---------- panels ---------- */
  const scrim = $(".scrim");
  const closeAll = () => { document.querySelectorAll(".sheet.open,.mmenu.open").forEach(e => e.classList.remove("open")); scrim.classList.remove("on"); document.body.style.overflow = ""; };
  const open = el => { closeAll(); el.classList.add("open"); scrim.classList.add("on"); document.body.style.overflow = "hidden"; };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open-cart],[data-open-wish],[data-open-menu],[data-close],[data-add],[data-wish],[data-qty],[data-rm]");
    if (!t) return;
    if (t.matches("[data-open-cart]")) { renderCart(); open($("#cart")); }
    else if (t.matches("[data-open-wish]")) { renderWish(); open($("#wish")); }
    else if (t.matches("[data-open-menu]")) open($(".mmenu"));
    else if (t.matches("[data-close]")) closeAll();
    else if (t.matches("[data-add]")) { e.preventDefault(); add(t.dataset.add, +(t.dataset.n || 1)); }
    else if (t.matches("[data-wish]")) { e.preventDefault(); toggleWish(t.dataset.wish); }
    else if (t.matches("[data-qty]")) { const [h, d] = t.dataset.qty.split("|"); setQty(h, +d); }
    else if (t.matches("[data-rm]")) { cart = cart.filter(i => i.h !== t.dataset.rm); commit(); }
  });
  scrim.addEventListener("click", closeAll);
  document.addEventListener("keydown", e => e.key === "Escape" && closeAll());

  /* ---------- cart ---------- */
  function commit() { save("fg_cart", cart); save("fg_wish", wish); counts(); renderCart(); renderWish(); syncWishBtns(); }
  function add(h, n) { const i = cart.find(x => x.h === h); i ? i.q += n : cart.push({ h, q: n }); commit(); renderCart(); open($("#cart")); }
  function setQty(h, d) { const i = cart.find(x => x.h === h); if (!i) return; i.q += d; if (i.q < 1) cart = cart.filter(x => x !== i); commit(); }
  function counts() {
    const c = cart.reduce((a, i) => a + i.q, 0);
    document.querySelectorAll("[data-cart-count]").forEach(e => e.textContent = c);
    document.querySelectorAll("[data-wish-count]").forEach(e => e.textContent = wish.length);
  }
  function renderCart() {
    const bd = $("#cart .bd"), ft = $("#cart .ft");
    const sub = cart.reduce((a, i) => a + (byHandle(i.h)?.price || 0) * i.q, 0);
    const left = Math.max(0, FREE_SHIP - sub);
    if (!cart.length) { bd.innerHTML = `<p style="margin-bottom:18px">Your bag is empty.</p><a class="btn block" href="shop.html">Shop All</a>`; ft.innerHTML = ""; return; }
    bd.innerHTML = `<p class="u" style="margin-bottom:8px">${left ? `You're ${gbp(left)} away from free UK delivery` : "You've unlocked free UK delivery"}</p><div class="ship-bar" style="margin-bottom:22px"><i style="width:${Math.min(100, sub / FREE_SHIP * 100)}%"></i></div>` +
      cart.map(i => { const p = byHandle(i.h); if (!p) return ""; return `<div class="line-item"><a href="product.html?p=${p.handle}"><img src="${IMG + p.images[0]}" alt=""></a><div><a href="product.html?p=${p.handle}" class="u">${p.name}</a><div style="color:var(--muted);font-size:12px">${p.colour} · One Size</div><div class="qty"><button data-qty="${p.handle}|-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-qty="${p.handle}|1" aria-label="Increase">+</button></div></div><div style="text-align:right">${gbp(p.price * i.q)}<br><button class="u ul" data-rm="${p.handle}" style="margin-top:28px;color:var(--muted)">Remove</button></div></div>`; }).join("");
    ft.innerHTML = `<div style="display:flex;justify-content:space-between" class="u"><span>Subtotal</span><span>${gbp(sub)}</span></div><small style="color:var(--muted)">Shipping & discount codes calculated at checkout.</small><button class="btn block" data-checkout>Checkout</button>`;
    $("[data-checkout]", ft).onclick = () => { location.href = "checkout.html"; };
  }

  /* ---------- wishlist ---------- */
  function toggleWish(h) { wish = wish.includes(h) ? wish.filter(x => x !== h) : [...wish, h]; commit(); toast(wish.includes(h) ? "Added to wishlist" : "Removed from wishlist"); }
  function syncWishBtns() { document.querySelectorAll("[data-wish]").forEach(b => b.classList.toggle("on", wish.includes(b.dataset.wish))); }
  function renderWish() {
    const bd = $("#wish .bd");
    bd.innerHTML = wish.length ? wish.map(h => { const p = byHandle(h); if (!p) return ""; return `<div class="line-item"><a href="product.html?p=${p.handle}"><img src="${IMG + p.images[0]}" alt=""></a><div><a class="u" href="product.html?p=${p.handle}">${p.name}</a><div style="color:var(--muted);font-size:12px">${p.colour}</div><button class="u ul" data-add="${p.handle}" style="margin-top:12px">Add to bag</button></div><div>${gbp(p.price)}<br><button class="u ul" data-wish="${p.handle}" style="margin-top:28px;color:var(--muted)">Remove</button></div></div>`; }).join("") : "<p>Save your favourite caps here by tapping the heart.</p>";
  }

  /* ---------- toast + newsletter ---------- */
  let tt; function toast(m) { const t = $(".toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); }
  window.FG.toast = toast;
  $("[data-news]").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("You're on the list"); });

  /* ---------- stock (optional per product: stock, low, restock "YYYY-MM-DD", restockNote) ---------- */
  const tracked = p => typeof p.stock === "number";
  const soldOut = p => tracked(p) && p.stock <= 0;
  const isLow = p => tracked(p) && p.stock > 0 && p.stock <= (p.low ?? 5);
  function stockMsg(p) {
    if (!tracked(p)) return "";
    if (!soldOut(p)) return isLow(p) ? `Only ${p.stock} left` : "";
    if (p.restockNote) return p.restockNote;
    const d = /^\d{4}-\d{2}-\d{2}$/.test(p.restock || "") ? new Date(p.restock + "T12:00:00Z") : null;
    if (d && d.getTime() > Date.now() - 864e5) return "Back in stock " + d.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
    return "More coming soon";
  }
  Object.assign(window.FG, { soldOut, isLow, stockMsg });

  /* ---------- product card (shared) ---------- */
  window.FG.card = p => `<div class="card">
    <a href="product.html?p=${p.handle}" class="img">
      <img src="${IMG + p.images[0]}" alt="${p.name}, ${p.colour}" loading="lazy">${p.images[1] ? `<img class="alt" src="${IMG + p.images[1]}" alt="" loading="lazy">` : ""}
    </a>
    ${soldOut(p) ? `<span class="badge u">Sold out</span>` : isLow(p) ? `<span class="badge u low">${stockMsg(p)}</span>` : p.badge ? `<span class="badge u">${p.badge}</span>` : ""}
    <button class="wish" data-wish="${p.handle}" aria-label="Wishlist">${ICON.heart}</button>
    ${soldOut(p) ? "" : `<button class="qa btn light" data-add="${p.handle}">Quick Add</button>`}
    <a href="product.html?p=${p.handle}" class="meta"><span>${p.name}${soldOut(p) ? `<small class="stock-note">${stockMsg(p)}</small>` : ""}<small>${p.colour}</small></span><span>${gbp(p.price)}</span></a>
  </div>`;
  window.FG.afterRender = syncWishBtns;

  /* generic forms (wholesale / contact) */
  document.querySelectorAll("form.f").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); f.classList.add("sent"); f.querySelectorAll("input,select,textarea,button[type=submit]").forEach(x => x.disabled = true); }));

  counts();
  document.addEventListener("DOMContentLoaded", syncWishBtns);
})();
