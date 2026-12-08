/* Factory for Golf: shared layout (top bar, header + mega menu, mobile menu, cart sheet, wishlist, footer, loader). */
(function () {
  const P = window.FG_PRODUCTS || [];
  const IMG = "assets/img/";
  const FREE_SHIP = 50; // placeholder threshold: confirm with client
  const gbp = n => "£" + Number(n).toFixed(2).replace(/\.00$/, "");
  const $ = (s, r = document) => r.querySelector(s);
  const byHandle = h => P.find(p => p.handle === h);
  window.FG = { P, IMG, gbp, byHandle };

  const LOGO = `<svg viewBox="0 0 120 80" aria-hidden="true"><text x="2" y="70" font-family="Cormorant Garamond,Georgia,serif" font-size="74" font-weight="600" fill="currentColor">F</text><text x="50" y="74" font-family="Cormorant Garamond,Georgia,serif" font-size="74" font-weight="600" fill="currentColor">G</text><rect x="58" y="6" width="4.5" height="52" fill="currentColor"/><path d="M62.5 6 L92 14 L62.5 24 Z" fill="currentColor"/></svg>`;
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
    $("[data-checkout]", ft).onclick = () => toast("Checkout connects when the store goes live on Shopify");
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

  /* ---------- product card (shared) ---------- */
  window.FG.card = p => `<div class="card">
    <a href="product.html?p=${p.handle}" class="img">
      <img src="${IMG + p.images[0]}" alt="${p.name}, ${p.colour}" loading="lazy">${p.images[1] ? `<img class="alt" src="${IMG + p.images[1]}" alt="" loading="lazy">` : ""}
    </a>
    ${p.badge ? `<span class="badge u">${p.badge}</span>` : ""}
    <button class="wish" data-wish="${p.handle}" aria-label="Wishlist">${ICON.heart}</button>
    <button class="qa btn light" data-add="${p.handle}">Quick Add</button>
    <a href="product.html?p=${p.handle}" class="meta"><span>${p.name}<small>${p.colour}</small></span><span>${gbp(p.price)}</span></a>
  </div>`;
  window.FG.afterRender = syncWishBtns;

  /* generic forms (wholesale / contact) */
  document.querySelectorAll("form.f").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); f.classList.add("sent"); f.querySelectorAll("input,select,textarea,button[type=submit]").forEach(x => x.disabled = true); }));

  counts();
  document.addEventListener("DOMContentLoaded", syncWishBtns);
})();
