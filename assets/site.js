/* Cards by Aniata: shared site script (needs config.js loaded first) */
(function(){
"use strict";

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => new Intl.NumberFormat("en-US", { style:"currency", currency:"USD" }).format(n);
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const clamp = v => Math.max(0, Math.min(1, v));
const smooth = t => t * t * (3 - 2 * t);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(location.search);
const PAGE = document.body.dataset.page;

CONFIG.products.forEach(p => p.id = slug(p.name));
const byId = Object.fromEntries(CONFIG.products.map(p => [p.id, p]));
const cardUrl = p => `card.html?c=${encodeURIComponent(p.id)}`;

/* ---------- card artwork (SVG) ---------- */
function starPts(cx, cy, r){
  const p = [];
  for (let i = 0; i < 10; i++){
    const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r;
    p.push((cx + Math.cos(a) * rr).toFixed(1) + "," + (cy + Math.sin(a) * rr).toFixed(1));
  }
  return p.join(" ");
}
function art(type, [bg, fg, ac]){
  let flake = "";
  for (let i = 0; i < 6; i++) flake += `<g transform="rotate(${i*60} 50 70)" stroke="${fg}" stroke-width="3" stroke-linecap="round"><line x1="50" y1="70" x2="50" y2="38"/><line x1="50" y1="50" x2="42" y2="42"/><line x1="50" y1="50" x2="58" y2="42"/></g>`;
  const dots = [[18,22],[82,30],[24,118],[78,112],[70,16],[14,70],[88,80]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${ac}" opacity=".6"/>`).join("");
  const g = {
    tree: `<polygon points="50,30 32,62 68,62" fill="${fg}"/><polygon points="50,46 26,86 74,86" fill="${fg}"/><polygon points="50,64 20,110 80,110" fill="${fg}"/><rect x="45" y="110" width="10" height="12" fill="#6b4a2b"/><polygon points="${starPts(50,26,8)}" fill="${ac}"/><circle cx="42" cy="78" r="2.6" fill="${ac}"/><circle cx="60" cy="96" r="2.6" fill="${ac}"/><circle cx="37" cy="100" r="2.6" fill="${ac}"/><circle cx="58" cy="74" r="2.6" fill="${ac}"/>${dots}`,
    star: `${dots}<polygon points="${starPts(50,66,30)}" fill="${ac}"/>`,
    ornament: `<line x1="50" y1="10" x2="50" y2="40" stroke="${ac}" stroke-width="1.5"/><rect x="43" y="38" width="14" height="9" rx="2" fill="${ac}"/><circle cx="50" cy="78" r="30" fill="${fg}"/><path d="M21 72 Q50 86 79 72" stroke="${ac}" stroke-width="3" fill="none"/><path d="M23 88 Q50 100 77 88" stroke="${ac}" stroke-width="2" fill="none"/><circle cx="39" cy="64" r="6" fill="#fff" opacity=".3"/>`,
    snowflake: flake + `<circle cx="50" cy="70" r="4" fill="${ac}"/>`,
    wreath: `<circle cx="50" cy="70" r="27" fill="none" stroke="${fg}" stroke-width="13"/><circle cx="50" cy="70" r="27" fill="none" stroke="#3f8a66" stroke-width="5" stroke-dasharray="4 6"/><circle cx="34" cy="88" r="3.4" fill="${ac}"/><circle cx="66" cy="88" r="3.4" fill="${ac}"/><circle cx="26" cy="64" r="3.4" fill="${ac}"/><circle cx="74" cy="60" r="3.4" fill="${ac}"/><path d="M50 44 L38 34 L38 52 Z M50 44 L62 34 L62 52 Z" fill="${ac}"/><circle cx="50" cy="44" r="3.5" fill="${ac}"/>`,
    gift: `${dots}<rect x="24" y="58" width="52" height="48" rx="2" fill="${fg}"/><rect x="20" y="48" width="60" height="12" rx="2" fill="${fg}"/><rect x="46" y="48" width="8" height="58" fill="${ac}"/><path d="M50 48 C36 28 24 42 50 48 C76 42 64 28 50 48" fill="none" stroke="${ac}" stroke-width="4"/>`,
    photo: `<rect x="20" y="28" width="60" height="68" rx="3" fill="#fff"/><rect x="25" y="33" width="50" height="46" fill="${fg}"/><circle cx="63" cy="45" r="5" fill="${ac}"/><polygon points="25,79 42,57 55,71 63,63 75,79" fill="${bg}" opacity=".85"/><text x="50" y="118" text-anchor="middle" font-family="Caveat,cursive" font-size="13" fill="${ac}">your photo here</text>`
  };
  return `<svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="140" fill="${bg}"/>${g[type] || ""}</svg>`;
}
function itemHTML(p){
  return `<article class="item reveal" data-cat="${esc(p.cat)}">
    <a class="item-link" href="${cardUrl(p)}">
      <div class="art">${art(p.art, p.colors)}</div>
      <h3>${esc(p.name)}</h3>
      <div class="meta"><span>${esc(p.cat)}</span><b>${money(p.price)}</b></div>
    </a>
    <button class="quick-add" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">+</button>
  </article>`;
}

/* ---------- header + footer (same on every page) ---------- */
function renderChrome(){
  const nav = [["cards.html","Cards",["cards","card"]],["about.html","About me",["about"]],["faq.html","How it works",["faq"]],["custom.html","Custom cards",["custom"]]];
  $("#hdr").innerHTML = `<div class="wrap">
    <a href="index.html" class="logo">Aniata<span>cards</span></a>
    <nav class="links" id="links" aria-label="Main">${nav.map(([h, t, k]) => `<a href="${h}"${k.includes(PAGE) ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    <div class="right">
      <a class="acct-link" id="acctLink" href="login.html" hidden${["login","account"].includes(PAGE) ? ' aria-current="page"' : ""}>Sign in</a>
      <a class="cart-btn" href="cart.html"${PAGE === "cart" ? ' aria-current="page"' : ""}>Cart <span class="count" id="cartCount">0</span></a>
      <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">☰</button>
    </div></div>`;
  $("#ftr").innerHTML = `<div class="wrap">
    <div class="f-grid">
      <div><a href="index.html" class="logo">Aniata<span>cards</span></a><p>Christmas cards made by hand, at home, one at a time.</p></div>
      <div><h4>Explore</h4><ul>${nav.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="cart.html">Cart</a></li>${AUTH_ON ? `<li><a href="account.html">Your account</a></li>` : ""}</ul></div>
      <div><h4>Say hello</h4><ul><li><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></li>${CONFIG.socials.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul></div>
    </div>
    <div class="f-bottom">© ${new Date().getFullYear()} Cards by Aniata. Made by hand, at home.</div></div>`;

  const hdr = $("#hdr"), overHero = PAGE === "home";
  const state = () => hdr.classList.toggle("solid", !overHero || scrollY > 40);
  addEventListener("scroll", state, { passive:true }); state();
  const burger = $("#burger"), links = $("#links");
  burger.onclick = () => { const o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o); hdr.classList.add("solid"); };
}

/* ---------- toast ---------- */
function toast(text, withCart){
  let el = $("#toast");
  if (!el){ el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.innerHTML = esc(text) + (withCart ? ` <a href="cart.html">View cart</a>` : "");
  el.classList.add("on");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 3000);
}

/* ===================== ACCOUNTS (Supabase) ===================== */
const AUTH_ON = !!(CONFIG.supabase && CONFIG.supabase.url && CONFIG.supabase.anonKey);
const baseUrl = new URL(".", location.href).href;     // works on user.github.io/ and user.github.io/repo/
const safeNext = n => /^[a-z0-9-]+\.html(\?[\w=&%.-]*)?$/i.test(n || "") ? n : "account.html";
let sb = null, user = null, authReady = Promise.resolve();

async function initAuth(){
  if (!AUTH_ON) return;
  try {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    sb = createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);
    const { data } = await sb.auth.getSession();
    user = data.session ? data.session.user : null;
    sb.auth.onAuthStateChange((_event, session) => { user = session ? session.user : null; renderAuthLink(); });
  } catch (err) {
    console.warn("Sign-in is unavailable:", err);
    sb = null;
  }
  renderAuthLink();
}
function renderAuthLink(){
  const a = $("#acctLink"); if (!a) return;
  if (!sb){ a.hidden = true; return; }
  a.hidden = false;
  a.href = user ? "account.html" : "login.html";
  a.textContent = user ? "Account" : "Sign in";
}
function friendlyAuthError(err){
  const m = (err && err.message) || "";
  if (/invalid login credentials/i.test(m)) return "That email and password don't match. Try again or reset your password.";
  if (/email not confirmed/i.test(m)) return "Please confirm your email first. Check your inbox for the link.";
  if (/already registered|already exists/i.test(m)) return "There's already an account with that email. Try signing in instead.";
  if (/password should be at least/i.test(m)) return "Your password needs to be at least 8 characters.";
  if (/rate limit|too many/i.test(m)) return "Too many tries. Please wait a minute and try again.";
  return m || "Something went wrong. Please try again.";
}
const notSetUp = `<div class="auth-card center"><span class="hand" style="font-size:2rem;color:var(--red)">Accounts are coming soon</span><p class="muted">For now you can order as a guest. It only takes a minute.</p><a class="btn" href="cards.html">See the cards</a></div>`;
const googleIcon = `<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;

/* ---------- cart store (localStorage, shared by all pages) ---------- */
const KEY = "aniataCart";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(KEY) || "[]").filter(l => byId[l.id] && l.qty > 0); } catch {}
const saveCart = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} updateCount(); };
const cartTotal = () => cart.reduce((s, l) => s + byId[l.id].price * l.qty, 0);
const cartCount = () => cart.reduce((s, l) => s + l.qty, 0);
function updateCount(pop){
  const c = $("#cartCount"); if (!c) return;
  c.textContent = cartCount();
  if (pop){ c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
}
function addToCart(id, qty, note){
  qty = Math.max(1, parseInt(qty) || 1); note = (note || "").trim();
  const ex = cart.find(l => l.id === id && l.note === note);
  if (ex) ex.qty += qty; else cart.push({ id, qty, note });
  saveCart(); updateCount(true);
  toast(`Added ${byId[id].name}`, true);
}
addEventListener("storage", e => {
  if (e.key !== KEY) return;
  try { cart = JSON.parse(e.newValue || "[]").filter(l => byId[l.id]); } catch {}
  updateCount(); if (PAGE === "cart") pages.cart();
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  e.preventDefault(); addToCart(b.dataset.add, 1, "");
});

/* ---------- reveals ---------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold:.1 }) : null;
function observeReveals(){ $$(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in")); }

/* ---------- sending orders/requests (Formspree or email app) ---------- */
async function sendForm(subject, data){
  if (CONFIG.formEndpoint){
    const fd = new FormData();
    fd.append("_subject", subject);
    Object.entries(data).forEach(([k, v]) => fd.append(k, v));
    const r = await fetch(CONFIG.formEndpoint, { method:"POST", headers:{ Accept:"application/json" }, body:fd });
    if (!r.ok) throw new Error("send failed");
    return "sent";
  }
  const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "mail";
}
function paymentUrl(total, ref){
  const p = CONFIG.payment, amt = total.toFixed(2);
  if (p.method === "paypal" && p.handle) return `https://www.paypal.com/paypalme/${encodeURIComponent(p.handle)}/${amt}USD`;
  if (p.method === "venmo" && p.handle) return `https://venmo.com/${encodeURIComponent(p.handle)}?txn=pay&amount=${amt}&note=${encodeURIComponent("Card order " + ref)}`;
  if (p.method === "link" && p.url) return p.url;
  return "";
}

/* ---------- shared widgets ---------- */
function reviews(){
  const qs = $("#quotes"), dots = $("#dots"); if (!qs) return;
  let qi = 0, timer;
  CONFIG.reviews.forEach((r, i) => {
    qs.insertAdjacentHTML("beforeend", `<div class="quote${i ? "" : " on"}"><p>“${esc(r.text)}”</p><span>${esc(r.name)}</span></div>`);
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Review " + (i + 1)); if (!i) b.className = "on";
    b.onclick = () => { show(i); start(); }; dots.appendChild(b);
  });
  function show(i){
    qi = i;
    $$(".quote", qs).forEach((q, j) => q.classList.toggle("on", j === i));
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
  }
  function start(){ clearInterval(timer); if (CONFIG.reviews.length > 1) timer = setInterval(() => show((qi + 1) % CONFIG.reviews.length), 6000); }
  start();
}

/* ===================== PAGES ===================== */
const pages = {

  home(){
    const now = new Date();
    if (now.getMonth() === 11 && now.getDate() === 25) $("#days").innerHTML = "<b>Merry Christmas!</b>";
    else {
      let t = new Date(now.getFullYear(), 11, 25); if (now > t) t = new Date(now.getFullYear() + 1, 11, 25);
      const d = Math.ceil((t - now) / 86400000);
      $("#days").innerHTML = `<b>${d} day${d === 1 ? "" : "s"}</b> until Christmas. Order early so I have time to make yours.`;
    }

    $("#frontArt").innerHTML = art("tree", ["#9e2b25","#1f5a43","#e8c46a"]);
    const scene = $("#scene"), tilt = $("#tilt"), book = $("#book"), front = $("#front"), nameIn = $("#toName");
    scene.addEventListener("pointermove", e => {
      if (reduce || e.pointerType !== "mouse") return;
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tilt.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 8}deg)`;
      front.style.setProperty("--shine", (x * 160) + "%");
    });
    scene.addEventListener("pointerleave", () => { tilt.style.transform = ""; front.style.setProperty("--shine", "-60%"); });
    let typeTimer;
    const message = () => `Dear ${nameIn.value.trim() || "you"},\n\nWishing you a cozy, merry Christmas and a bright new year.`;
    const typeMsg = () => {
      clearInterval(typeTimer);
      const el = $("#msg"), txt = message();
      if (reduce){ el.textContent = txt; return; }
      let i = 0; el.textContent = "";
      typeTimer = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(typeTimer); }, 30);
    };
    const setCard = open => {
      book.classList.toggle("open", open);
      $("#hint").textContent = open ? "tap to close" : "tap the card to open";
      book.setAttribute("aria-label", open ? "Close the card" : "Open the card");
      if (open) setTimeout(typeMsg, 650);
    };
    book.addEventListener("click", () => setCard(!book.classList.contains("open")));
    book.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); book.click(); } });
    nameIn.addEventListener("input", () => {
      if (!book.classList.contains("open")) setCard(true);
      else { clearInterval(typeTimer); $("#msg").textContent = message(); }
    });

    if (!reduce){
      const cv = $("#heroSnow"), ctx = cv.getContext("2d"), hero = $(".hero");
      let W, H, flakes = [], running = true, raf;
      const size = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        W = hero.clientWidth; H = hero.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        flakes = Array.from({ length:Math.round(Math.min(70, W / 18)) }, () => ({ x:Math.random() * W, y:Math.random() * H, r:.8 + Math.random() * 1.8, s:.25 + Math.random() * .5, ph:Math.random() * 6.28 }));
      };
      const draw = () => {
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#fff";
        for (const f of flakes){
          f.ph += .006; f.y += f.s; f.x += Math.sin(f.ph) * .25;
          if (f.y > H + 5){ f.y = -5; f.x = Math.random() * W; }
          ctx.globalAlpha = .35 + f.r * .2;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        }
        if (running) raf = requestAnimationFrame(draw);
      };
      addEventListener("resize", size); size(); draw();
      if (io) new IntersectionObserver(([e]) => { running = e.isIntersecting; cancelAnimationFrame(raf); if (running) draw(); }).observe(hero);
    }

    $("#featured").innerHTML = CONFIG.products.filter(p => p.featured).slice(0, 4).map(itemHTML).join("");
    $("#teaserA").innerHTML = art("wreath", ["#f7efe2","#2b6a4e","#b3312a"]);
    $("#teaserB").innerHTML = art("star", ["#0f2a3f","#1b4161","#e8c46a"]);
    reviews();
  },

  cards(){
    const grid = $("#grid"), filters = $("#filters");
    grid.innerHTML = CONFIG.products.map(itemHTML).join("");
    const start = CONFIG.categories.includes(params.get("cat")) ? params.get("cat") : "All";
    const apply = c => {
      $$(".chip", filters).forEach(x => x.classList.toggle("on", x.textContent === c));
      $$(".item", grid).forEach(el => { el.classList.toggle("hide", c !== "All" && el.dataset.cat !== c); el.classList.add("in"); });
      const u = new URL(location.href);
      if (c === "All") u.searchParams.delete("cat"); else u.searchParams.set("cat", c);
      history.replaceState(null, "", u);
    };
    ["All", ...CONFIG.categories].forEach(c => {
      const b = document.createElement("button");
      b.className = "chip"; b.textContent = c; b.onclick = () => apply(c);
      filters.appendChild(b);
    });
    apply(start);
  },

  card(){
    const p = byId[params.get("c")], view = $("#product");
    if (!p){
      document.title = "Card not found | Cards by Aniata";
      view.innerHTML = `<div class="wrap center" style="padding:60px 0"><span class="hand" style="font-size:2.6rem;color:var(--red)">Hmm, I can't find that card.</span><p class="muted">It may have sold out for the season.</p><a class="btn" href="cards.html">See all cards</a></div>`;
      return;
    }
    document.title = `${p.name} | Cards by Aniata`;
    const md = $('meta[name="description"]'); if (md) md.content = p.desc;
    const related = CONFIG.products.filter(x => x.id !== p.id).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
    view.innerHTML = `<div class="wrap">
      <a class="crumb" href="cards.html">← All cards</a>
      <div class="p-grid">
        <div class="p-art"><div class="art">${art(p.art, p.colors)}</div></div>
        <div class="p-info">
          <a class="eyebrow" style="text-decoration:none" href="cards.html?cat=${encodeURIComponent(p.cat)}">${esc(p.cat)}</a>
          <h1>${esc(p.name)}</h1>
          <div class="p-price">${money(p.price)} <small>${p.cat === "Bundles" ? "per bundle" : "per card"}</small></div>
          <p class="p-desc">${esc(p.desc)}</p>
          <ul class="p-details">${CONFIG.cardDetails.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
          <label class="f">Message for inside (optional)<input id="pNote" maxlength="120" placeholder="e.g. Love from the Garcia family"></label>
          <div class="buy-row">
            <div class="qty"><button id="pDec" aria-label="Fewer">−</button><input id="pQty" value="1" inputmode="numeric" aria-label="Quantity"><button id="pInc" aria-label="More">+</button></div>
            <button class="btn" id="pAdd">Add to cart · <span id="pSub">${money(p.price)}</span></button>
          </div>
          <button class="btn ghost block" id="pBuy" style="margin-top:12px">Buy now</button>
          <div class="note-made">${esc(CONFIG.madeNote)}</div>
          <p style="margin-top:16px"><button class="link" id="pShare">Copy link to this card</button></p>
        </div>
      </div>
      <section class="related">
        <h2 style="font-size:2rem">You might also like</h2>
        <div class="grid">${related.map(itemHTML).join("")}</div>
      </section></div>`;
    const q = $("#pQty"), sub = $("#pSub");
    const setQ = v => { v = Math.max(1, Math.min(999, parseInt(v) || 1)); q.value = v; sub.textContent = money(p.price * v); };
    $("#pDec").onclick = () => setQ(+q.value - 1);
    $("#pInc").onclick = () => setQ(+q.value + 1);
    q.onchange = () => setQ(q.value);
    $("#pAdd").onclick = () => addToCart(p.id, q.value, $("#pNote").value);
    $("#pBuy").onclick = () => { addToCart(p.id, q.value, $("#pNote").value); location.href = "cart.html"; };
    $("#pShare").onclick = async () => {
      try { await navigator.clipboard.writeText(location.href); toast("Link copied"); } catch { toast("Copy the link from the address bar"); }
    };
  },

  about(){
    $("#letter").innerHTML = art("star", ["#fffaf1","#b3312a","#d2a649"]);
    const track = $("#envTrack"), flap = $("#flap"), seal = $("#seal"), letter = $("#letter"), steps = $$(".env-steps li");
    let target = 0, cur = 0, raf = null;
    const frame = () => {
      cur += (target - cur) * (reduce ? 1 : .12);
      const ps = smooth(clamp(cur / .25)), p1 = smooth(clamp((cur - .25) / .25)), p2 = smooth(clamp((cur - .5) / .4));
      seal.style.opacity = 1 - ps; seal.style.transform = `scale(${1 - ps * .4})`;
      flap.style.transform = `rotateX(${p1 * 180}deg)`;
      flap.classList.toggle("behind", p1 > .5);
      letter.style.transform = `translateY(${-p2 * 78}%)`;
      const idx = cur < .3 ? 0 : cur < .6 ? 1 : 2;
      steps.forEach((li, i) => li.classList.toggle("active", i === idx));
      raf = Math.abs(target - cur) > .001 ? requestAnimationFrame(frame) : null;
    };
    const onScroll = () => {
      const r = track.getBoundingClientRect();
      target = clamp(-r.top / (r.height - innerHeight));
      if (!raf) raf = requestAnimationFrame(frame);
    };
    addEventListener("scroll", onScroll, { passive:true }); onScroll();
    reviews();
  },

  faq(){
    $("#faqList").innerHTML = CONFIG.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  },

  custom(){
    $("#needBy").min = new Date().toISOString().slice(0, 10);
    $$(".mailLink").forEach(a => { a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
    authReady.then(() => {           // signed-in customers get their name/email filled in
      if (!user) return;
      const f = $("#customForm");
      if (!f.email.value) f.email.value = user.email || "";
      const n = user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name);
      if (n && !f.name.value) f.name.value = n;
    });
    $("#customForm").addEventListener("submit", async e => {
      e.preventDefault();
      const f = e.target, m = $("#customMsg"), btn = $("button[type=submit]", f);
      if (!f.checkValidity()){ f.reportValidity(); return; }
      const data = Object.fromEntries(new FormData(f));
      btn.disabled = true;
      try {
        const how = await sendForm("Custom card request from " + data.name, data);
        m.className = "msg full show";
        m.textContent = how === "sent" ? "Thank you! I'll get back to you soon." : "Your email app should open with your idea filled in. Just hit send!";
        if (how === "sent") f.reset();
      } catch {
        m.className = "msg full show err"; m.textContent = "Something went wrong. Please email " + CONFIG.email + " directly.";
      }
      btn.disabled = false;
    });
  },

  cart(){
    const view = $("#cartView");
    if (!cart.length){
      view.innerHTML = `<div class="empty-cart"><span class="hand">Your cart is empty</span><p class="muted">Pick a few cards and they'll show up here.</p><a class="btn" href="cards.html">See the cards</a></div>`;
      return;
    }
    const total = cartTotal();
    view.innerHTML = `<div class="cart-grid">
      <div id="lines">${cart.map((l, i) => {
        const p = byId[l.id];
        return `<div class="line">
          <a class="thumb" href="${cardUrl(p)}">${art(p.art, p.colors)}</a>
          <div>
            <h3><a href="${cardUrl(p)}">${esc(p.name)}</a></h3>
            ${l.note ? `<div class="note">Inside: “${esc(l.note)}”</div>` : ""}
            <div class="qty"><button data-dec="${i}" aria-label="Fewer">−</button><input value="${l.qty}" data-q="${i}" inputmode="numeric" aria-label="Quantity"><button data-inc="${i}" aria-label="More">+</button></div>
          </div>
          <div class="end">${money(p.price * l.qty)}<button class="link rm" data-rm="${i}">Remove</button></div>
        </div>`;
      }).join("")}
      <p style="margin-top:20px"><a href="cards.html" class="link">← Keep browsing</a></p></div>
      <aside class="summary">
        <h2>Checkout</h2>
        <div id="acctBar"></div>
        <form id="checkout" novalidate>
          <label class="f">Your name<input name="name" required autocomplete="name"></label>
          <label class="f">Email<input name="email" type="email" required autocomplete="email"></label>
          <label class="f">Phone (optional)<input name="phone" type="tel" autocomplete="tel"></label>
          <label class="f">How would you like your cards?<select name="delivery" id="delSel">${CONFIG.delivery.map(d => `<option>${esc(d)}</option>`).join("")}</select></label>
          <label class="f" id="addrWrap">Address<textarea name="address" id="addrIn" placeholder="Street, city, ZIP"></textarea></label>
          <label class="f">Notes (optional)<textarea name="notes" placeholder="Anything I should know?"></textarea></label>
          <label class="check" id="saveWrap" hidden><input type="checkbox" id="saveDetails" checked> Save my details for next time</label>
          <div class="sum"><span>Total</span><span>${money(total)}</span></div>
          <button class="btn block" id="payBtn" type="submit">Continue to ${esc(CONFIG.payment.label || "payment")}</button>
        </form>
        <p class="pay-note">Your order details are sent to me, then the payment page opens so you can pay ${money(total)}.</p>
      </aside></div>`;

    const f = $("#checkout"), sel = $("#delSel"), aw = $("#addrWrap"), ai = $("#addrIn");
    const syncAddr = () => { const need = !/pick/i.test(sel.value); aw.style.display = need ? "" : "none"; ai.required = need; };
    sel.onchange = syncAddr; syncAddr();

    // accounts: prefill for signed-in customers, offer sign-in to guests
    authReady.then(async () => {
      const bar = $("#acctBar"); if (!bar || !sb) return;
      if (!user){
        bar.innerHTML = `<p class="acct-bar">Have an account? <a href="login.html?next=cart.html">Sign in</a> to fill this in and track your order. Or just check out as a guest.</p>`;
        return;
      }
      bar.innerHTML = `<p class="acct-bar">Signed in as <b>${esc(user.email)}</b>. This order will be saved to <a href="account.html">your account</a>.</p>`;
      $("#saveWrap").hidden = false;
      const { data: prof } = await sb.from("profiles").select("full_name, phone, address").eq("id", user.id).maybeSingle();
      const fill = (name, v) => { if (v && !f[name].value) f[name].value = v; };
      fill("email", user.email);
      fill("name", (prof && prof.full_name) || (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)));
      fill("phone", prof && prof.phone);
      fill("address", prof && prof.address);
    });

    $("#lines").addEventListener("click", e => {
      const t = e.target.closest("button"); if (!t) return;
      const d = t.dataset;
      if (d.inc !== undefined) cart[d.inc].qty++;
      else if (d.dec !== undefined){ if (--cart[d.dec].qty < 1) cart.splice(d.dec, 1); }
      else if (d.rm !== undefined) cart.splice(d.rm, 1);
      else return;
      const keep = Object.fromEntries(new FormData(f));    // don't lose what they typed
      saveCart(); pages.cart();
      const nf = $("#checkout"); if (nf) Object.entries(keep).forEach(([k, v]) => { if (nf[k] && v) nf[k].value = v; });
      if (nf) nf.delivery.dispatchEvent(new Event("change"));
    });
    $("#lines").addEventListener("change", e => {
      const i = e.target.dataset.q; if (i === undefined) return;
      const v = parseInt(e.target.value);
      if (!v || v < 1) cart.splice(i, 1); else cart[i].qty = Math.min(999, v);
      saveCart(); pages.cart();
    });

    f.addEventListener("submit", async e => {
      e.preventDefault();
      if (!f.checkValidity()){ f.reportValidity(); return; }
      const ref = "ANI-" + Date.now().toString(36).slice(-5).toUpperCase();
      const url = paymentUrl(total, ref);
      if (!url){ toast("Payment isn't set up yet. Please email " + CONFIG.email); return; }
      const data = Object.fromEntries(new FormData(f));
      const items = cart.map(l => ({ id:l.id, name:byId[l.id].name, qty:l.qty, price:byId[l.id].price, note:l.note || "" }));
      const emailData = Object.assign({}, data, {
        order: ref,
        items: items.map(i => `${i.qty} × ${i.name} (${money(i.price)} each)${i.note ? ` [inside: "${i.note}"]` : ""}`).join("\n"),
        total: money(total),
        account: user ? "yes (" + user.email + ")" : "guest"
      });

      const win = window.open(url, "_blank");    // open now so pop-up blockers allow it
      if (win) win.opener = null;
      const btn = $("#payBtn"); btn.disabled = true; btn.textContent = "Sending…";

      let sent = true;
      try { await sendForm(`New card order ${ref} from ${data.name}`, emailData); } catch { sent = false; }

      if (sb && user){                            // save to order history
        try {
          await sb.from("orders").insert({
            ref, user_id:user.id, name:data.name, email:data.email, phone:data.phone || null,
            delivery:data.delivery, address:data.address || null, notes:data.notes || null, items, total
          });
          if ($("#saveDetails") && $("#saveDetails").checked){
            await sb.from("profiles").upsert({ id:user.id, full_name:data.name, phone:data.phone || null, address:data.address || null, updated_at:new Date().toISOString() });
          }
        } catch (err){ console.warn("Couldn't save order to account:", err); }
      }

      cart = []; saveCart();
      view.innerHTML = `<div class="done">
        <span class="hand">Thank you, ${esc(data.name.split(" ")[0])}!</span>
        <p>Your order number is <b>${ref}</b>. Total: <b>${money(total)}</b></p>
        <p class="muted">${win ? "Finish paying in the tab that just opened." : "Tap below to pay."} I'll email you at ${esc(data.email)} once I've got your order.</p>
        ${sent ? "" : `<p class="msg err show">Your order details couldn't be sent. Please email ${esc(CONFIG.email)} with order ${ref}.</p>`}
        <p><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Open payment page</a></p>
        <p>${user ? `<a class="link" href="account.html">See it in your account</a> · ` : ""}<a class="link" href="index.html">Back to home</a></p></div>`;
      scrollTo({ top:0, behavior:"smooth" });
    });
  },

  /* ---------- sign in / create account / reset password ---------- */
  login(){
    const view = $("#authView");
    if (!sb){ view.innerHTML = notSetUp; return; }
    const next = safeNext(params.get("next"));

    if (params.get("mode") === "reset"){
      if (!user){
        view.innerHTML = `<div class="auth-card center"><h1>Link expired</h1><p class="muted">That reset link has expired or was already used.</p><a class="btn" href="login.html">Request a new one</a></div>`;
        return;
      }
      view.innerHTML = `<div class="auth-card">
        <h1>Choose a new password</h1>
        <form id="resetForm" novalidate>
          <label class="f">New password<input name="password" type="password" required minlength="8" autocomplete="new-password"></label>
          <label class="f">Type it again<input name="confirm" type="password" required minlength="8" autocomplete="new-password"></label>
          <div class="msg" id="authMsg" role="status"></div>
          <button class="btn block" type="submit">Save new password</button>
        </form></div>`;
      $("#resetForm").addEventListener("submit", async e => {
        e.preventDefault();
        const f = e.target, m = $("#authMsg");
        if (!f.checkValidity()){ f.reportValidity(); return; }
        if (f.password.value !== f.confirm.value){ m.className = "msg err show"; m.textContent = "Those passwords don't match."; return; }
        const { error } = await sb.auth.updateUser({ password:f.password.value });
        if (error){ m.className = "msg err show"; m.textContent = friendlyAuthError(error); return; }
        m.className = "msg show"; m.textContent = "Password updated! Taking you to your account…";
        setTimeout(() => location.href = "account.html", 1200);
      });
      return;
    }

    if (user){ location.replace(next); return; }
    let mode = params.get("mode") === "signup" ? "signup" : "signin";

    const render = () => {
      const up = mode === "signup";
      view.innerHTML = `<div class="auth-card">
        <span class="hand auth-hello">${up ? "Welcome!" : "Welcome back!"}</span>
        <div class="tabs" role="tablist">
          <button role="tab" data-mode="signin" aria-selected="${!up}">Sign in</button>
          <button role="tab" data-mode="signup" aria-selected="${up}">Create account</button>
        </div>
        ${CONFIG.googleSignIn ? `<button class="google-btn" id="gBtn" type="button">${googleIcon} Continue with Google</button><div class="divider"><span>or with email</span></div>` : ""}
        <form id="authForm" novalidate>
          ${up ? `<label class="f">Your name<input name="name" required autocomplete="name"></label>` : ""}
          <label class="f">Email<input name="email" type="email" required autocomplete="email"></label>
          <label class="f">Password<input name="password" type="password" required ${up ? 'minlength="8" autocomplete="new-password" placeholder="At least 8 characters"' : 'autocomplete="current-password"'}></label>
          <div class="msg" id="authMsg" role="status"></div>
          <button class="btn block" type="submit">${up ? "Create account" : "Sign in"}</button>
        </form>
        ${up ? "" : `<p class="center" style="margin:14px 0 0"><button class="link" id="forgot" type="button">Forgot your password?</button></p>`}
        <p class="auth-foot">No account needed to order. <a href="cart.html">Check out as a guest</a>.</p>
      </div>`;

      $$(".tabs button", view).forEach(b => b.onclick = () => { mode = b.dataset.mode; render(); });
      const m = $("#authMsg");
      const say = (t, err) => { m.className = "msg show" + (err ? " err" : ""); m.textContent = t; };

      if ($("#gBtn")) $("#gBtn").onclick = async () => {
        const { error } = await sb.auth.signInWithOAuth({ provider:"google", options:{ redirectTo: baseUrl + next } });
        if (error) say(friendlyAuthError(error), true);
      };

      $("#authForm").addEventListener("submit", async e => {
        e.preventDefault();
        const f = e.target, btn = $("button[type=submit]", f);
        if (!f.checkValidity()){ f.reportValidity(); return; }
        btn.disabled = true;
        const email = f.email.value.trim(), password = f.password.value;
        if (mode === "signin"){
          const { error } = await sb.auth.signInWithPassword({ email, password });
          if (error){ say(friendlyAuthError(error), true); btn.disabled = false; return; }
          location.href = next;
        } else {
          const { data, error } = await sb.auth.signUp({ email, password, options:{ data:{ full_name:f.name.value.trim() }, emailRedirectTo: baseUrl + next } });
          if (error){ say(friendlyAuthError(error), true); btn.disabled = false; return; }
          if (data.session){ location.href = next; return; }
          say(`Almost done! I sent a confirmation link to ${email}. Click it to finish creating your account.`);
          f.reset(); btn.disabled = false;
        }
      });

      if ($("#forgot")) $("#forgot").onclick = async () => {
        const f = $("#authForm"), email = f.email.value.trim();
        if (!email || !f.email.checkValidity()){ say("Type your email above first, then tap \"Forgot your password?\" again.", true); f.email.focus(); return; }
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: baseUrl + "login.html?mode=reset" });
        if (error){ say(friendlyAuthError(error), true); return; }
        say(`If there's an account for ${email}, a reset link is on its way.`);
      };
    };
    render();
  },

  /* ---------- account: details + order history ---------- */
  async account(){
    const view = $("#acctView");
    if (!sb){ view.innerHTML = notSetUp; return; }
    if (!user){ location.replace("login.html?next=account.html"); return; }

    const [profRes, ordRes] = await Promise.all([
      sb.from("profiles").select("full_name, phone, address").eq("id", user.id).maybeSingle(),
      sb.from("orders").select("ref, created_at, items, total, status, delivery").order("created_at", { ascending:false })
    ]);
    const prof = profRes.data || {};
    const orders = ordRes.data || [];
    const first = (prof.full_name || (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || "").split(" ")[0];
    if (first) $("#hello").textContent = `Hi, ${first}!`;

    const orderHTML = o => `<div class="order">
      <div class="o-head"><b>${esc(o.ref)}</b><span class="status s-${slug(o.status || "received")}">${esc(o.status || "Received")}</span></div>
      <div class="muted o-meta">${new Date(o.created_at).toLocaleDateString(undefined, { year:"numeric", month:"short", day:"numeric" })}${o.delivery ? " · " + esc(o.delivery) : ""}</div>
      <ul>${(o.items || []).map(i => `<li>${i.qty} × ${byId[i.id] ? `<a href="${cardUrl(byId[i.id])}">${esc(i.name)}</a>` : esc(i.name)}${i.note ? ` <span class="muted">· inside: “${esc(i.note)}”</span>` : ""}</li>`).join("")}</ul>
      <div class="o-total">${money(Number(o.total))}</div>
    </div>`;

    view.innerHTML = `<div class="acct-grid">
      <div>
        <h2 style="font-size:1.8rem">Your orders</h2>
        ${ordRes.error ? `<p class="msg err show">Couldn't load your orders right now. Please refresh.</p>` :
          orders.length ? orders.map(orderHTML).join("") :
          `<div class="empty-cart" style="padding:30px 0;text-align:left"><p class="muted">No orders yet. When you check out while signed in, your orders show up here.</p><a class="btn" href="cards.html">See the cards</a></div>`}
      </div>
      <aside class="summary">
        <h2>Your details</h2>
        <p class="muted" style="margin:0 0 6px">${esc(user.email)}</p>
        <form id="profForm" novalidate>
          <label class="f">Name<input name="full_name" autocomplete="name" value="${esc(prof.full_name || "")}"></label>
          <label class="f">Phone<input name="phone" type="tel" autocomplete="tel" value="${esc(prof.phone || "")}"></label>
          <label class="f">Address<textarea name="address" placeholder="Street, city, ZIP">${esc(prof.address || "")}</textarea></label>
          <div class="msg" id="profMsg" role="status"></div>
          <button class="btn block" type="submit">Save details</button>
        </form>
        <p class="pay-note">These fill in checkout for you automatically.</p>
        <div class="acct-actions">
          <a class="link" href="login.html?mode=reset" id="changePw">Change password</a>
          <button class="link" id="signOut" type="button">Sign out</button>
        </div>
        <p class="pay-note">Want your account deleted? Email <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>.</p>
      </aside></div>`;

    $("#profForm").addEventListener("submit", async e => {
      e.preventDefault();
      const f = e.target, m = $("#profMsg"), btn = $("button[type=submit]", f);
      btn.disabled = true;
      const { error } = await sb.from("profiles").upsert({ id:user.id, full_name:f.full_name.value.trim(), phone:f.phone.value.trim() || null, address:f.address.value.trim() || null, updated_at:new Date().toISOString() });
      m.className = "msg show" + (error ? " err" : "");
      m.textContent = error ? "Couldn't save. Please try again." : "Saved!";
      btn.disabled = false;
    });
    $("#signOut").onclick = async () => { await sb.auth.signOut(); location.href = "index.html"; };
  }
};

/* ---------- boot ---------- */
renderChrome();
updateCount();
authReady = initAuth();
if (PAGE === "login" || PAGE === "account"){
  authReady.then(() => pages[PAGE]()).then(observeReveals);
} else {
  if (pages[PAGE]) pages[PAGE]();
  observeReveals();
}
})();
