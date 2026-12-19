/* SADA static store — plain JS, each feature isolated in try/catch so one failure never kills buttons.
   Programmed system: live inventory, persistent cart/orders, admin dashboard, status history.
   v5: images are real responsive WebP files (img/*-WIDTH.v5.webp); SADA_IMG/SADA_SRCSET
   maps are injected by build.py from imgmap.py. Below-fold images load lazily. */
window.SADA_IMG={"hero": "img/hero-960.v5.webp", "graphite": "img/graphite-960.v5.webp", "bone": "img/bone-960.v5.webp", "midnight": "img/midnight-960.v5.webp", "g1": "img/g1-960.v5.webp", "g2": "img/g2-960.v5.webp", "g3": "img/g3-960.v5.webp", "g4": "img/g4-960.v5.webp", "living": "img/living-960.v5.webp", "lifestyle": "img/lifestyle-960.v5.webp", "mqTouch": "img/mqTouch-960.v5.webp", "accCase": "img/accCase-960.v5.webp", "accCushions": "img/accCushions-960.v5.webp", "accStand": "img/accStand-960.v5.webp", "accCovers": "img/accCovers-960.v5.webp", "comfort": "img/bone-960.v5.webp", "horizon": "img/graphite-960.v5.webp"};
window.SADA_SRCSET={"hero": "img/hero-480.v5.webp 480w, img/hero-720.v5.webp 720w, img/hero-960.v5.webp 960w, img/hero-1920.v5.webp 1920w", "graphite": "img/graphite-480.v5.webp 480w, img/graphite-720.v5.webp 720w, img/graphite-960.v5.webp 960w, img/graphite-1440.v5.webp 1440w, img/graphite-1920.v5.webp 1920w", "bone": "img/bone-480.v5.webp 480w, img/bone-720.v5.webp 720w, img/bone-960.v5.webp 960w, img/bone-1440.v5.webp 1440w, img/bone-1920.v5.webp 1920w", "midnight": "img/midnight-480.v5.webp 480w, img/midnight-720.v5.webp 720w, img/midnight-960.v5.webp 960w, img/midnight-1440.v5.webp 1440w, img/midnight-1920.v5.webp 1920w", "g1": "img/g1-480.v5.webp 480w, img/g1-720.v5.webp 720w, img/g1-960.v5.webp 960w, img/g1-1440.v5.webp 1440w, img/g1-1920.v5.webp 1920w", "g2": "img/g2-480.v5.webp 480w, img/g2-720.v5.webp 720w, img/g2-960.v5.webp 960w, img/g2-1440.v5.webp 1440w, img/g2-1920.v5.webp 1920w", "g3": "img/g3-480.v5.webp 480w, img/g3-720.v5.webp 720w, img/g3-960.v5.webp 960w, img/g3-1440.v5.webp 1440w, img/g3-1920.v5.webp 1920w", "g4": "img/g4-480.v5.webp 480w, img/g4-720.v5.webp 720w, img/g4-960.v5.webp 960w, img/g4-1440.v5.webp 1440w, img/g4-1920.v5.webp 1920w", "living": "img/living-480.v5.webp 480w, img/living-720.v5.webp 720w, img/living-960.v5.webp 960w, img/living-1440.v5.webp 1440w, img/living-1920.v5.webp 1920w", "lifestyle": "img/lifestyle-480.v5.webp 480w, img/lifestyle-720.v5.webp 720w, img/lifestyle-960.v5.webp 960w, img/lifestyle-1440.v5.webp 1440w, img/lifestyle-1920.v5.webp 1920w", "mqTouch": "img/mqTouch-480.v5.webp 480w, img/mqTouch-720.v5.webp 720w, img/mqTouch-960.v5.webp 960w, img/mqTouch-1440.v5.webp 1440w, img/mqTouch-1920.v5.webp 1920w", "accCase": "img/accCase-480.v5.webp 480w, img/accCase-720.v5.webp 720w, img/accCase-960.v5.webp 960w, img/accCase-1440.v5.webp 1440w, img/accCase-1920.v5.webp 1920w", "accCushions": "img/accCushions-480.v5.webp 480w, img/accCushions-720.v5.webp 720w, img/accCushions-960.v5.webp 960w, img/accCushions-1440.v5.webp 1440w, img/accCushions-1920.v5.webp 1920w", "accStand": "img/accStand-480.v5.webp 480w, img/accStand-720.v5.webp 720w, img/accStand-960.v5.webp 960w, img/accStand-1440.v5.webp 1440w, img/accStand-1920.v5.webp 1920w", "accCovers": "img/accCovers-480.v5.webp 480w, img/accCovers-720.v5.webp 720w, img/accCovers-960.v5.webp 960w, img/accCovers-1440.v5.webp 1440w, img/accCovers-1920.v5.webp 1920w", "comfort": "img/bone-480.v5.webp 480w, img/bone-720.v5.webp 720w, img/bone-960.v5.webp 960w, img/bone-1440.v5.webp 1440w, img/bone-1920.v5.webp 1920w", "horizon": "img/graphite-480.v5.webp 480w, img/graphite-720.v5.webp 720w, img/graphite-960.v5.webp 960w, img/graphite-1440.v5.webp 1440w, img/graphite-1920.v5.webp 1920w"};

window.SADA_IMG = window.SADA_IMG || {};
window.SADA_SRCSET = window.SADA_SRCSET || {};
function sadaImgTag(key, alt, sizes) {
  return '<img src="' + window.SADA_IMG[key] + '" srcset="' + window.SADA_SRCSET[key] +
    '" sizes="' + sizes + '" alt="' + alt + '" loading="lazy" decoding="async" fetchpriority="low">';
}
(function () {
  "use strict";
  var PRODUCTS = [
    { id: "pro", name: "صدى برو SADA Pro", price: 1299, cat: "headphones", img: "graphite", desc: "إلغاء ضوضاء 45dB وبطارية 40 ساعة", stock: 12 },
    { id: "sada", name: "صدى SADA", price: 899, cat: "headphones", img: "midnight", desc: "صوت متوازن وإلغاء ضوضاء ذكي", stock: 8 },
    { id: "lite", name: "صدى لايت SADA Lite", price: 549, cat: "headphones", img: "bone", desc: "خفيفة للاستخدام اليومي", stock: 3 },
    { id: "case", name: "حقيبة سفر", price: 149, cat: "acc", img: "accCase", icon: "🧳", desc: "حماية صلبة للتنقل", stock: 20 },
    { id: "cushions", name: "وسائد بديلة", price: 99, cat: "acc", img: "accCushions", icon: "🎧", desc: "رغوة ذاكرة مريحة", stock: 5 },
    { id: "cable", name: "كابل USB-C مضفر", price: 59, cat: "acc", img: "g4", icon: "🔌", desc: "شحن سريع 1.5 متر", stock: 2 },
    { id: "stand", name: "قاعدة شحن لاسلكي", price: 179, cat: "acc", img: "accStand", icon: "🔋", desc: "شحن مغناطيسي سريع", stock: 0 },
    { id: "covers", name: "أغطية ألوان", price: 79, cat: "acc", img: "accCovers", icon: "🎨", desc: "ثلاثة ألوان قابلة للتبديل", stock: 6 }
  ];
  var COLORS = { graphite: "جرافيت", bone: "عاجي", midnight: "ليلي" };
  var STATUS = ["تم الاستلام", "قيد التجهيز", "تم الشحن", "تم التوصيل", "ملغي"];
  var FREE_SHIP = 500, SHIP_FEE = 35;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function fmt(n) { return Math.round(n).toLocaleString("en-US") + " ر.س"; }
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function prod(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmtDate(iso) {
    try {
      var d = new Date(iso);
      function p(n) { return (n < 10 ? "0" : "") + n; }
      return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
    } catch (e) { return ""; }
  }

  /* ---------- Inventory (persistent) ---------- */
  function stockMap() {
    var m = load("sada_stock", null);
    if (!m) { m = {}; PRODUCTS.forEach(function (p) { m[p.id] = p.stock; }); save("sada_stock", m); }
    return m;
  }
  function stockOf(id) { var m = stockMap(); return typeof m[id] === "number" ? m[id] : (prod(id) ? prod(id).stock : 0); }
  function setStock(id, n) { var m = stockMap(); m[id] = Math.max(0, n); save("sada_stock", m); }
  function stockLabel(id) {
    var s = stockOf(id);
    if (s <= 0) return '<span class="stock stock-out">نفدت الكمية</span>';
    if (s <= 3) return '<span class="stock stock-low">آخر ' + s + ' قطع — اطلب قبل النفاد</span>';
    return '<span class="stock stock-ok">متوفر: ' + s + '</span>';
  }
  function decrementStock(items) { items.forEach(function (i) { setStock(i.id, stockOf(i.id) - i.qty); }); }
  function restoreStock(items) { items.forEach(function (i) { setStock(i.id, stockOf(i.id) + i.qty); }); }

  /* ---------- Cart ---------- */
  function cart() { return load("sada_cart", []); }
  function setCart(c, pop) { save("sada_cart", c); badge(pop); }
  function inCartQty(id) { return cart().reduce(function (a, i) { return a + (i.id === id ? i.qty : 0); }, 0); }
  function badge(pop) {
    var n = cart().reduce(function (a, i) { return a + i.qty; }, 0);
    $$(".badge").forEach(function (b) {
      b.textContent = n; b.style.display = n ? "flex" : "none";
      if (pop && n) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
    });
  }
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function addToCart(id, qty, color) {
    var p = prod(id); if (!p) return;
    var st = stockOf(id), already = inCartQty(id);
    if (st <= 0) { toast("المنتج نفد من المخزون"); return; }
    if (already + qty > st) {
      qty = st - already;
      if (qty <= 0) { toast("وصلت للحد الأقصى المتوفر (" + st + ")"); return; }
      toast("أضفنا المتوفر فقط: " + qty + " (المخزون " + st + ")");
    } else toast("انضافت للسلة ✓");
    var c = cart(), key = id + "|" + (color || ""), found = null;
    c.forEach(function (i) { if (i.key === key) found = i; });
    if (found) found.qty += qty; else c.push({ key: key, id: id, qty: qty, color: color || "" });
    setCart(c, true);
  }
  function totals(c, coupon) {
    var sub = 0;
    c.forEach(function (i) { var p = prod(i.id); if (p) sub += p.price * i.qty; });
    var disc = coupon ? Math.round(sub * 0.10 * 100) / 100 : 0;
    var after = sub - disc;
    var ship = c.length === 0 ? 0 : (after >= FREE_SHIP ? 0 : SHIP_FEE);
    var total = after + ship;
    var vat = Math.round((total * 15 / 115) * 100) / 100;
    return { sub: sub, disc: disc, after: after, ship: ship, total: total, vat: vat };
  }
  function shipBarHTML(after) {
    if (after >= FREE_SHIP) return '<div class="shipbar"><div class="shipbar-fill" style="width:100%"></div></div><p class="shipmsg ok">🎉 شحنك مجاني</p>';
    var left = Math.round(FREE_SHIP - after), pct = Math.min(100, Math.round(after / FREE_SHIP * 100));
    return '<div class="shipbar"><div class="shipbar-fill" style="width:' + pct + '%"></div></div><p class="shipmsg">باقي ' + fmt(left) + ' للشحن المجاني</p>';
  }
  /* Reflect stock on any static add buttons / stock labels (compare, product) */
  function paintStock() {
    $$("[data-stock-for]").forEach(function (el) { el.innerHTML = stockLabel(el.getAttribute("data-stock-for")); });
    $$("[data-add]").forEach(function (b) {
      if (b.id === "p-add") return; /* product page manages its own button */
      var id = b.getAttribute("data-add");
      if (stockOf(id) <= 0) { b.disabled = true; b.textContent = "نفدت الكمية"; }
    });
  }

  /* --- Nav hamburger --- */
  try {
    var burger = $(".burger"), mmenu = $(".mmenu");
    if (burger && mmenu) burger.addEventListener("click", function () { mmenu.classList.toggle("open"); });
    badge(); paintStock();
  } catch (e) {}

  /* --- Reveal on scroll (with safety fallback) --- */
  try {
    var rvs = $$(".rv");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      rvs.forEach(function (el) { io.observe(el); });
      setTimeout(function () { rvs.forEach(function (el) { el.classList.add("in"); }); }, 2500);
    } else { rvs.forEach(function (el) { el.classList.add("in"); }); }
  } catch (e) { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }

  /* --- Count-up --- */
  try {
    $$("[data-count]").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-count")), suf = el.getAttribute("data-suf") || "";
      var started = false;
      function run() {
        if (started) return; started = true;
        var t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1200, 1);
          el.textContent = Math.round(target * p) + suf;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
      if ("IntersectionObserver" in window) {
        var io2 = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { run(); io2.disconnect(); } }); }, { threshold: 0.4 });
        io2.observe(el);
      } else run();
    });
  } catch (e) {}

  /* --- Dot nav active state --- */
  try {
    var dots = $$(".dots a");
    if (dots.length && "IntersectionObserver" in window) {
      var io3 = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) dots.forEach(function (d) { d.classList.toggle("on", d.getAttribute("href") === "#" + en.target.id); });
        });
      }, { threshold: 0.4 });
      dots.forEach(function (d) { var s = $(d.getAttribute("href")); if (s) io3.observe(s); });
    }
  } catch (e) {}

  /* --- Gestures --- */
  try {
    var gItems = $$(".g-item"), gImg = $("#g-img"), gCap = $("#g-cap");
    if (gItems.length && gImg && !$("#gestures.gestures-sec")) {
      var gi = 0, gTimer = null;
      function showG(n) {
        gi = n;
        gItems.forEach(function (it, i) {
          it.classList.remove("on"); it.classList.toggle("done", i < n);
        });
        var it = gItems[n];
        gImg.src = it.getAttribute("data-img");
        if (gCap) gCap.textContent = it.getAttribute("data-cap");
        void it.offsetWidth; it.classList.add("on");
        clearTimeout(gTimer);
        gTimer = setTimeout(function () { showG((gi + 1) % gItems.length); }, 3600);
      }
      gItems.forEach(function (it, i) { it.addEventListener("click", function () { showG(i); }); });
      showG(0);
    }
  } catch (e) {}

  /* --- CTA swatches (ring only) --- */
  try {
    $$(".sw").forEach(function (sw) {
      sw.addEventListener("click", function () {
        $$(".sw").forEach(function (s) { s.classList.remove("on"); });
        sw.classList.add("on");
        var cn = $("#cta-color"); if (cn) cn.textContent = sw.getAttribute("data-name");
        var buy = $("#cta-buy"); if (buy) buy.setAttribute("href", "product.html?color=" + sw.getAttribute("data-color"));
      });
    });
  } catch (e) {}

  /* --- Add-to-cart buttons (event delegation, survives re-renders) --- */
  try {
    document.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("[data-add]") : null;
      if (!b || b.disabled) return;
      var qty = parseInt(b.getAttribute("data-qty") || "1", 10);
      addToCart(b.getAttribute("data-add"), qty, b.getAttribute("data-color") || "");
    });
  } catch (e) {}

  /* --- Product page --- */
  try {
    var pImg = $("#p-img");
    if (pImg) {
      var cur = "graphite", qn = 1;
      var q = new URLSearchParams(location.search).get("color");
      function paintProduct() {
        var st = stockOf("pro");
        var sl = $("#p-stock"); if (sl) sl.innerHTML = stockLabel("pro");
        var ab = $("#p-add");
        if (ab) {
          ab.disabled = st <= 0;
          ab.textContent = st <= 0 ? "نفدت الكمية" : "أضف للسلة";
        }
        if (qn > Math.max(st, 1)) qn = Math.max(st, 1);
        $("#q-num").textContent = qn;
        if (ab) ab.setAttribute("data-qty", qn);
      }
      function setColor(c) {
        if (!COLORS[c]) return; cur = c;
        pImg.src = window.SADA_IMG[c]; if (window.SADA_SRCSET[c]) pImg.srcset = window.SADA_SRCSET[c];
        $("#p-color-name").textContent = COLORS[c];
        $$(".sw").forEach(function (s) { s.classList.toggle("on", s.getAttribute("data-color") === c); });
        var ab = $("#p-add"); if (ab) ab.setAttribute("data-color", c);
      }
      $$(".sw").forEach(function (s) { s.addEventListener("click", function () { setColor(s.getAttribute("data-color")); }); });
      setColor(q || "graphite");
      $("#q-plus").addEventListener("click", function () {
        var st = stockOf("pro");
        if (qn >= st) { toast("هذا كل المتوفر في المخزون (" + st + ")"); return; }
        qn = Math.min(qn + 1, 9); paintProduct();
      });
      $("#q-minus").addEventListener("click", function () { qn = Math.max(qn - 1, 1); paintProduct(); });
      paintProduct();
    }
  } catch (e) {}

  /* --- Store page --- */
  try {
    var grid = $("#store-grid");
    if (grid) {
      var state = { q: "", cat: "all", sort: "new" };
      function mediaHTML(p, sizes) {
        return p.img ? sadaImgTag(p.img, esc(p.name), sizes || "(max-width:560px) 92vw, (max-width:900px) 46vw, 31vw")
                     : '<div class="pimg-ic">' + p.icon + "</div>";
      }
      function cardHTML(p) {
        var st = stockOf(p.id);
        var link = p.id === "pro" ? '<a class="btn ghost sm" href="product.html">التفاصيل</a>' : "";
        var addBtn = st <= 0
          ? '<button class="btn sm" disabled>نفدت الكمية</button>'
          : '<button class="btn sm" data-add="' + p.id + '">أضف للسلة</button>';
        return '<article class="pcard">' + mediaHTML(p) + '<div class="pb"><h3>' + esc(p.name) + '</h3><p class="mut">' + esc(p.desc) +
          '</p>' + stockLabel(p.id) + '<div class="pr">' + fmt(p.price) + ' <small>شامل الضريبة</small></div><div class="acts">' +
          addBtn + '<button class="btn ghost sm" data-quick="' + p.id + '">عرض سريع</button>' + link + "</div></div></article>";
      }
      function render() {
        var list = PRODUCTS.filter(function (p) {
          return (state.cat === "all" || p.cat === state.cat) && p.name.indexOf(state.q) !== -1;
        });
        if (state.sort === "asc") list.sort(function (a, b) { return a.price - b.price; });
        if (state.sort === "desc") list.sort(function (a, b) { return b.price - a.price; });
        if (state.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name, "ar"); });
        grid.innerHTML = list.length ? list.map(cardHTML).join("") : '<div class="empty"><div class="big">🔍</div>ما لقينا منتجات مطابقة لبحثك — جرّب كلمة ثانية</div>';
        var cnt = $("#store-count");
        if (cnt) cnt.textContent = "عرض " + list.length + " من " + PRODUCTS.length + " منتجات";
      }
      /* category chip counts */
      $$(".fbtn[data-cat]").forEach(function (b) {
        var cat = b.getAttribute("data-cat");
        var n = cat === "all" ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === cat; }).length;
        var sp = b.querySelector(".cnt"); if (sp) sp.textContent = "(" + n + ")";
      });
      var searchT = null;
      $("#store-search").addEventListener("input", function (e) {
        var v = e.target.value.trim();
        clearTimeout(searchT);
        searchT = setTimeout(function () { state.q = v; render(); }, 300);
      });
      $$(".fbtn").forEach(function (b) {
        b.addEventListener("click", function () {
          $$(".fbtn").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on"); state.cat = b.getAttribute("data-cat"); render();
        });
      });
      $("#store-sort").addEventListener("change", function (e) { state.sort = e.target.value; render(); });
      render();

      /* Quick-view modal */
      var modal = $("#qv-modal");
      function closeQV() { if (modal) modal.style.display = "none"; }
      function openQV(id) {
        var p = prod(id); if (!p || !modal) return;
        var st = stockOf(id);
        $("#qv-body").innerHTML = mediaHTML(p, "(max-width:900px) 90vw, 560px") + '<div class="qv-txt"><h3>' + esc(p.name) + '</h3><p class="mut">' + esc(p.desc) + "</p>" +
          stockLabel(id) + '<div class="pr">' + fmt(p.price) + ' <small>شامل الضريبة</small></div>' +
          '<div class="acts" style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">' +
          (st <= 0 ? '<button class="btn sm" disabled>نفدت الكمية</button>' : '<button class="btn sm" data-add="' + id + '">أضف للسلة</button>') +
          (id === "pro" ? '<a class="btn ghost sm" href="product.html">صفحة المنتج</a>' : "") + "</div></div>";
        modal.style.display = "flex";
      }
      grid.addEventListener("click", function (ev) {
        var b = ev.target.closest ? ev.target.closest("[data-quick]") : null;
        if (b) openQV(b.getAttribute("data-quick"));
      });
      if (modal) {
        modal.addEventListener("click", function (ev) { if (ev.target === modal) closeQV(); });
        var qx = $("#qv-close"); if (qx) qx.addEventListener("click", closeQV);
        document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeQV(); });
      }
    }
  } catch (e) {}

  /* --- Cart page --- */
  try {
    var cartBox = $("#cart-items");
    if (cartBox) {
      var couponOn = load("sada_coupon", false);
      function renderCart() {
        var c = cart();
        if (!c.length) {
          cartBox.innerHTML = '<div class="empty"><div class="big">🛒</div>سلتك فاضية لسه<br><br><a class="btn" href="store.html">تصفح المتجر</a></div>';
          $("#cart-sum").style.display = "none"; return;
        }
        $("#cart-sum").style.display = "";
        cartBox.innerHTML = c.map(function (i, ix) {
          var p = prod(i.id); if (!p) return "";
          var media = p.img ? sadaImgTag(p.img, "", "90px") : '<div class="pimg-ic">' + p.icon + "</div>";
          var col = i.color ? ' <span class="mut">(' + COLORS[i.color] + ")</span>" : "";
          var st = stockOf(i.id);
          var maxed = i.qty >= st ? '<div class="stock stock-low">وصلت لحد المخزون (' + st + ')</div>' : "";
          return '<div class="cart-row">' + media + "<div><h3>" + esc(p.name) + col + '</h3><div class="mut">' + fmt(p.price) +
            "</div>" + maxed + '</div><div class="qty"><button data-dec="' + ix + '" aria-label="إنقاص">−</button><b>' + i.qty + '</b><button data-inc="' + ix +
            '" aria-label="زيادة">+</button></div><div><b>' + fmt(p.price * i.qty) + '</b><br><button class="fbtn" data-del="' + ix + '">حذف</button></div></div>';
        }).join("");
        var t = totals(c, couponOn);
        $("#s-sub").textContent = fmt(t.sub);
        $("#s-disc-row").style.display = t.disc ? "flex" : "none";
        $("#s-disc").textContent = "− " + fmt(t.disc);
        $("#s-ship").textContent = t.ship === 0 ? "مجاني" : fmt(t.ship);
        $("#s-vat").textContent = fmt(t.vat);
        $("#s-total").textContent = fmt(t.total);
        var sb = $("#ship-bar"); if (sb) sb.innerHTML = shipBarHTML(t.after);
        var cm = $("#coupon-msg");
        if (cm) cm.textContent = couponOn ? "الكوبون مطبّق: خصم 10%" : "";
      }
      cartBox.addEventListener("click", function (ev) {
        var c = cart();
        var inc = ev.target.getAttribute && ev.target.getAttribute("data-inc");
        var dec = ev.target.getAttribute && ev.target.getAttribute("data-dec");
        var del = ev.target.getAttribute && ev.target.getAttribute("data-del");
        if (inc !== null && inc !== undefined) {
          var it = c[+inc], st = stockOf(it.id);
          if (it.qty >= st) { toast("ما تقدر تتجاوز المخزون المتوفر (" + st + ")"); return; }
          it.qty++;
        }
        else if (dec !== null && dec !== undefined) { c[+dec].qty--; if (c[+dec].qty < 1) c.splice(+dec, 1); }
        else if (del !== null && del !== undefined) c.splice(+del, 1);
        else return;
        setCart(c); renderCart();
      });
      var cb = $("#coupon-btn");
      if (cb) cb.addEventListener("click", function () {
        var v = $("#coupon-in").value.trim().toUpperCase();
        if (v === "SADA10") { couponOn = true; save("sada_coupon", true); toast("انطبق الخصم 10% ✓"); }
        else { couponOn = false; save("sada_coupon", false); toast("الكوبون غير صحيح"); }
        renderCart();
      });
      renderCart();
    }
  } catch (e) {}

  /* --- Checkout page --- */
  try {
    var coForm = $("#checkout-form");
    if (coForm) {
      function renderSummary() {
        var c = cart();
        var t = totals(c, load("sada_coupon", false));
        $("#co-lines").innerHTML = c.map(function (i, ix) {
          var p = prod(i.id); if (!p) return "";
          return '<div class="row co-line"><span>' + esc(p.name) + '</span><span class="qty sm"><button type="button" data-codec="' + ix + '" aria-label="إنقاص">−</button><b>' + i.qty + '</b><button type="button" data-coinc="' + ix + '" aria-label="زيادة">+</button></span><span>' + fmt(p.price * i.qty) + "</span></div>";
        }).join("");
        $("#co-ship").textContent = t.ship === 0 ? "مجاني" : fmt(t.ship);
        $("#co-disc-row").style.display = t.disc ? "flex" : "none";
        $("#co-disc").textContent = "− " + fmt(t.disc);
        $("#co-total").textContent = fmt(t.total);
        var sn = $("#co-ship-note"); if (sn) sn.innerHTML = shipBarHTML(t.after);
        return t;
      }
      var c0 = cart();
      if (!c0.length) { $("#co-empty").style.display = "block"; coForm.style.display = "none"; $("#co-sum").style.display = "none"; }
      var curT = renderSummary();
      $("#co-lines").addEventListener("click", function (ev) {
        var c = cart();
        var inc = ev.target.getAttribute && ev.target.getAttribute("data-coinc");
        var dec = ev.target.getAttribute && ev.target.getAttribute("data-codec");
        if (inc !== null && inc !== undefined) {
          var it = c[+inc], st = stockOf(it.id);
          if (it.qty >= st) { toast("ما تقدر تتجاوز المخزون المتوفر (" + st + ")"); return; }
          it.qty++;
        } else if (dec !== null && dec !== undefined) { c[+dec].qty--; if (c[+dec].qty < 1) c.splice(+dec, 1); }
        else return;
        setCart(c); curT = renderSummary();
        if (!c.length) { $("#co-empty").style.display = "block"; coForm.style.display = "none"; $("#co-sum").style.display = "none"; }
      });
      $$("input[name=pay]").forEach(function (r) {
        r.addEventListener("change", function () { $("#card-fields").style.display = r.value === "card" && r.checked ? "block" : "none"; });
      });
      /* Card input formatting */
      var cardIn = $("#co-card");
      if (cardIn) cardIn.addEventListener("input", function () {
        var d = cardIn.value.replace(/\D/g, "").slice(0, 16);
        cardIn.value = d.replace(/(\d{4})(?=\d)/g, "$1 ");
      });
      var expIn = $("#co-exp");
      if (expIn) expIn.addEventListener("input", function () {
        var d = expIn.value.replace(/\D/g, "").slice(0, 4);
        expIn.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
      });
      var cvcIn = $("#co-cvc");
      if (cvcIn) cvcIn.addEventListener("input", function () { cvcIn.value = cvcIn.value.replace(/\D/g, "").slice(0, 3); });
      function bad(id, isBad) { var f = $("#" + id).closest(".fld"); if (f) f.classList.toggle("bad", isBad); return !isBad; }
      function validateField(id) {
        var v = $("#" + id).value.trim();
        if (id === "co-name") return bad(id, v.length < 3);
        if (id === "co-phone") return bad(id, !/^05\d{8}$/.test(v));
        if (id === "co-city") return bad(id, !v);
        if (id === "co-addr") return bad(id, v.length < 5);
        if (id === "co-card") return bad(id, !/^\d{16}$/.test(v.replace(/\s/g, "")));
        if (id === "co-exp") return bad(id, !/^\d{2}\/\d{2}$/.test(v));
        if (id === "co-cvc") return bad(id, !/^\d{3}$/.test(v));
        return true;
      }
      ["co-name", "co-phone", "co-city", "co-addr", "co-card", "co-exp", "co-cvc"].forEach(function (id) {
        var el = $("#" + id); if (!el) return;
        el.addEventListener("blur", function () { if (el.value.trim()) validateField(id); });
        el.addEventListener("input", function () { var f = el.closest(".fld"); if (f && f.classList.contains("bad")) validateField(id); });
        el.addEventListener("change", function () { validateField(id); });
      });
      coForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var c = cart();
        if (!c.length) { toast("سلتك فاضية"); return; }
        var pay = ($("input[name=pay]:checked") || {}).value || "cod";
        var ok = true;
        ok = validateField("co-name") && ok;
        ok = validateField("co-phone") && ok;
        ok = validateField("co-city") && ok;
        ok = validateField("co-addr") && ok;
        if (pay === "card") {
          ok = validateField("co-card") && ok;
          ok = validateField("co-exp") && ok;
          ok = validateField("co-cvc") && ok;
        }
        if (!ok) { toast("راجع الحقول المميزة بالأحمر"); return; }
        var over = c.filter(function (i) { return i.qty > stockOf(i.id); });
        if (over.length) { toast("كمية «" + prod(over[0].id).name + "» أكبر من المخزون المتوفر"); return; }
        curT = renderSummary();
        var orders = load("sada_orders", []);
        var num = "SADA-2026-" + (1001 + orders.length);
        var now = new Date().toISOString();
        orders.push({ num: num, name: $("#co-name").value.trim(), phone: $("#co-phone").value.trim(), city: $("#co-city").value, addr: $("#co-addr").value.trim(), pay: pay,
          items: c, total: Math.round(curT.total), status: 0, date: now, history: [{ s: 0, t: now }] });
        save("sada_orders", orders);
        decrementStock(c);
        setCart([]); save("sada_coupon", false);
        coForm.style.display = "none"; $("#co-sum").style.display = "none";
        var sb = $("#co-success"); sb.style.display = "block";
        $("#co-onum").textContent = num;
        var ot = $("#co-ototal"); if (ot) ot.textContent = fmt(curT.total);
        var tl = $("#co-track-link");
        if (tl) tl.setAttribute("href", "track.html?num=" + encodeURIComponent(num) + "&phone=" + encodeURIComponent($("#co-phone").value.trim()));
        toast("تم تأكيد طلبك ✓");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  } catch (e) {}

  /* --- Track page --- */
  try {
    var trForm = $("#track-form");
    if (trForm) {
      function orderHistory(o) {
        if (o.history && o.history.length) return o.history;
        var h = [{ s: 0, t: o.date }];
        if (o.status > 0) h.push({ s: o.status, t: o.date });
        return h;
      }
      function doTrack(num, phone) {
        var orders = load("sada_orders", []), o = null;
        orders.forEach(function (x) { if (x.num === num && x.phone === phone) o = x; });
        var box = $("#tr-result");
        if (!o) {
          box.innerHTML = '<div class="empty err-box"><div class="big">📦</div>ما لقينا طلب بهذا الرقم والجوال.<br>تأكد إن رقم الطلب يبدأ بـ SADA-2026 وإن الجوال هو نفس رقم الطلب، وحاول مرة ثانية.</div>';
          return;
        }
        var hist = orderHistory(o), times = {};
        hist.forEach(function (h) { times[h.s] = h.t; });
        var body;
        if (o.status === 4) {
          body = '<div class="empty err-box"><div class="big">✖</div>هذا الطلب ملغي' + (times[4] ? " بتاريخ " + fmtDate(times[4]) : "") + ". لو هذا خطأ، تواصل معنا من صفحة الدعم.</div>";
        } else {
          var tl = STATUS.slice(0, 4).map(function (s, i) {
            return '<div class="st' + (i <= o.status ? " done" : "") + '">' + s + (times[i] ? '<span class="st-time">' + fmtDate(times[i]) + "</span>" : "") + "</div>";
          }).join("");
          var pct = Math.round(o.status / 3 * 10000) / 100;
          body = '<div class="timeline"><div class="tl-track"><div class="tl-fill" style="width:' + pct + '%"></div></div>' + tl + "</div>";
        }
        var lines = o.items.map(function (i) { var p = prod(i.id); return p ? '<div class="row"><span>' + esc(p.name) + " × " + i.qty + "</span><span>" + fmt(p.price * i.qty) + "</span></div>" : ""; }).join("");
        box.innerHTML = '<div class="sumbox"><h3>طلب ' + esc(o.num) + "</h3>" + body + lines +
          '<div class="row tot"><span>الإجمالي</span><span>' + fmt(o.total) + "</span></div>" +
          '<p class="mut">الحالة الحالية: <b>' + STATUS[o.status] + "</b> — الدفع: " + (o.pay === "card" ? "بطاقة (تجريبي)" : "عند الاستلام") + " — المدينة: " + esc(o.city) + " — تاريخ الطلب: " + fmtDate(o.date) + "</p></div>";
      }
      trForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        doTrack($("#tr-num").value.trim().toUpperCase(), $("#tr-phone").value.trim());
      });
      var qp = new URLSearchParams(location.search);
      if (qp.get("num")) {
        $("#tr-num").value = qp.get("num");
        if (qp.get("phone")) $("#tr-phone").value = qp.get("phone");
        if (qp.get("phone")) doTrack(qp.get("num").toUpperCase(), qp.get("phone"));
      }
    }
  } catch (e) {}

  /* --- Admin page --- */
  try {
    var adBox = $("#admin-orders");
    if (adBox) {
      function renderKPIs(orders) {
        var rev = orders.filter(function (o) { return o.status !== 4; }).reduce(function (a, o) { return a + o.total; }, 0);
        var pending = orders.filter(function (o) { return o.status === 0 || o.status === 1; }).length;
        var low = PRODUCTS.filter(function (p) { return stockOf(p.id) <= 3; }).length;
        var box = $("#ad-kpis"); if (!box) return;
        box.innerHTML =
          '<div class="kpi"><div class="kpi-n">' + orders.length + '</div><div class="kpi-l">إجمالي الطلبات</div></div>' +
          '<div class="kpi"><div class="kpi-n">' + fmt(rev) + '</div><div class="kpi-l">إجمالي الإيرادات (بدون الملغي)</div></div>' +
          '<div class="kpi"><div class="kpi-n">' + pending + '</div><div class="kpi-l">طلبات قيد الانتظار</div></div>' +
          '<div class="kpi' + (low ? " warn" : "") + '"><div class="kpi-n">' + low + '</div><div class="kpi-l">تنبيهات مخزون منخفض (≤3)</div></div>';
      }
      function renderInventory() {
        var box = $("#ad-inventory"); if (!box) return;
        box.innerHTML = PRODUCTS.map(function (p) {
          return '<div class="inv-row"><span>' + esc(p.name) + "</span>" + stockLabel(p.id) +
            '<button class="btn sm" data-restock="' + p.id + '">إعادة تعبئة +10</button></div>';
        }).join("");
      }
      function renderMessages() {
        var box = $("#ad-messages"); if (!box) return;
        var msgs = load("sada_messages", []);
        box.innerHTML = msgs.length ? msgs.slice().reverse().map(function (m) {
          return '<div class="msg-item"><b>' + esc(m.name) + '</b> <span class="mut">' + esc(m.email) + " — " + fmtDate(m.date) + "</span><p>" + esc(m.msg) + "</p></div>";
        }).join("") : '<p class="mut">لا توجد رسائل بعد — جرّب إرسال رسالة من صفحة الدعم.</p>';
      }
      function renderAdmin() {
        var orders = load("sada_orders", []);
        renderKPIs(orders); renderInventory(); renderMessages();
        if (!orders.length) { adBox.innerHTML = '<div class="empty"><div class="big">🧾</div>لا توجد طلبات بعد. جرّب إتمام طلب من المتجر أو أضف طلبًا تجريبيًا.</div>'; return; }
        var rows = orders.slice().reverse().map(function (o) {
          var opts = STATUS.map(function (s, i) { return '<option value="' + i + '"' + (i === o.status ? " selected" : "") + ">" + s + "</option>"; }).join("");
          var items = o.items.map(function (i) { var p = prod(i.id); return p ? esc(p.name) + " ×" + i.qty : ""; }).join("، ");
          return "<tr><td><b>" + esc(o.num) + "</b><br><span class=\"mut\">" + fmtDate(o.date) + "</span></td><td>" + esc(o.name) + '<br><span class="mut">' + esc(o.phone) + "</span></td><td>" + esc(o.city) +
            "</td><td>" + items + "</td><td>" + fmt(o.total) + '</td><td><select data-status="' + esc(o.num) + '" aria-label="حالة الطلب">' + opts + "</select></td></tr>";
        }).join("");
        adBox.innerHTML = '<div class="tbl-scroll" style="margin-top:0"><table class="ad-tbl"><tr><th>الطلب</th><th>العميل</th><th>المدينة</th><th>المنتجات</th><th>الإجمالي</th><th>الحالة</th></tr>' + rows + "</table></div>";
      }
      adBox.addEventListener("change", function (ev) {
        var num = ev.target.getAttribute && ev.target.getAttribute("data-status");
        if (!num) return;
        var orders = load("sada_orders", []), ns = parseInt(ev.target.value, 10);
        orders.forEach(function (o) {
          if (o.num !== num || o.status === ns) return;
          if (!o.history) o.history = [{ s: 0, t: o.date }];
          if (ns === 4 && !o.stockRestored) { restoreStock(o.items); o.stockRestored = true; }
          if (ns !== 4 && o.stockRestored) { decrementStock(o.items); o.stockRestored = false; }
          o.status = ns;
          o.history.push({ s: ns, t: new Date().toISOString() });
        });
        save("sada_orders", orders); renderAdmin();
        toast("انحدّثت حالة الطلب " + num + " إلى «" + STATUS[ns] + "»");
      });
      var invBox = $("#ad-inventory");
      if (invBox) invBox.addEventListener("click", function (ev) {
        var b = ev.target.closest ? ev.target.closest("[data-restock]") : null;
        if (!b) return;
        var id = b.getAttribute("data-restock");
        setStock(id, stockOf(id) + 10);
        renderAdmin();
        toast("تمت إعادة تعبئة «" + prod(id).name + "» — المخزون الآن " + stockOf(id));
      });
      var seed = $("#ad-seed");
      if (seed) seed.addEventListener("click", function () {
        var orders = load("sada_orders", []);
        var now = new Date().toISOString();
        var items = [{ key: "pro|graphite", id: "pro", qty: 1, color: "graphite" }];
        orders.push({ num: "SADA-2026-" + (1001 + orders.length), name: "عميل تجريبي", phone: "0500000000", city: "الرياض", addr: "حي النرجس", pay: "cod",
          items: items, total: 1299, status: 1, date: now, history: [{ s: 0, t: now }, { s: 1, t: now }] });
        save("sada_orders", orders); decrementStock(items); renderAdmin();
        toast("انضاف طلب تجريبي — تتبعه برقمه وجوال 0500000000");
      });
      renderAdmin();
    }
  } catch (e) {}

  /* --- Support page --- */
  try {
    $$(".faq button").forEach(function (b) {
      b.addEventListener("click", function () { b.closest(".faq").classList.toggle("open"); });
    });
    var sf = $("#support-form");
    if (sf) sf.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = $("#sf-name").value.trim(), email = $("#sf-email").value.trim(), msg = $("#sf-msg").value.trim();
      if (name.length < 2 || email.indexOf("@") < 1 || msg.length < 5) { toast("عبّي الحقول بشكل صحيح"); return; }
      var msgs = load("sada_messages", []);
      msgs.push({ name: name, email: email, msg: msg, date: new Date().toISOString() });
      save("sada_messages", msgs);
      sf.reset();
      $("#sf-ok").style.display = "block";
      toast("وصلتنا رسالتك ✓ — تظهر الآن في لوحة الإدارة");
    });
  } catch (e) {}
})();

/* ===== Cinematic motion layer (isolated; failure never kills commerce) ===== */
(function () {
  "use strict";
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* --- Fill deferred images (data-img) from the image map --- */
  try {
    if (window.SADA_IMG) $$("img[data-img]").forEach(function (im) {
      var k = im.getAttribute("data-img");
      if (window.SADA_IMG[k]) {
        im.src = window.SADA_IMG[k];
        if (window.SADA_SRCSET[k]) im.srcset = window.SADA_SRCSET[k];
        if (!im.getAttribute("sizes")) im.sizes = "100vw";
        im.loading = "lazy"; im.decoding = "async";
      }
    });
  } catch (e) {}

  /* --- Nav glide pill --- */
  try {
    var linksBox = $(".links"), glide = $(".glide");
    if (linksBox && glide) {
      var navLinks = $$("a", linksBox);
      function moveTo(a) {
        if (!a) { glide.style.opacity = "0"; return; }
        glide.style.left = a.offsetLeft + "px";
        glide.style.width = a.offsetWidth + "px";
        glide.style.opacity = "1";
      }
      function home() { moveTo($("a.on", linksBox)); }
      navLinks.forEach(function (a) { a.addEventListener("mouseenter", function () { moveTo(a); }); });
      linksBox.addEventListener("mouseleave", home);
      home();
    }
  } catch (e) {}

  /* --- Nav slim on fast scroll + hide on CTA (home) --- */
  try {
    var header = $("header"), lastY = window.scrollY, lastT = performance.now(), slimT = null;
    var cta = $("#cta"), dots = $(".dots");
    window.addEventListener("scroll", function () {
      var y = window.scrollY, now = performance.now();
      var v = Math.abs(y - lastY) / Math.max(now - lastT, 1);
      lastY = y; lastT = now;
      if (header && v > 1.6) {
        header.classList.add("slim");
        clearTimeout(slimT);
        slimT = setTimeout(function () { header.classList.remove("slim"); }, 350);
      }
      if (cta && header) {
        var r = cta.getBoundingClientRect();
        var onCta = r.top < window.innerHeight * 0.45 && r.bottom > window.innerHeight * 0.4;
        header.classList.toggle("gone", onCta);
        if (dots) dots.classList.toggle("hide", onCta);
      }
    }, { passive: true });
  } catch (e) {}

  /* --- Word-by-word headline reveals --- */
  try {
    $$(".wr").forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w, i) {
        return '<span class="w" style="transition-delay:' + (i * 90) + 'ms">' + w + "</span>";
      }).join(" ");
    });
    if ("IntersectionObserver" in window) {
      var wio = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); wio.unobserve(en.target); } });
      }, { threshold: 0.35 });
      $$(".wr").forEach(function (el) { wio.observe(el); });
      setTimeout(function () { $$(".wr").forEach(function (el) { el.classList.add("in"); }); }, 3000);
    } else $$(".wr").forEach(function (el) { el.classList.add("in"); });
  } catch (e) { $$(".wr").forEach(function (el) { el.classList.add("in"); }); }

  /* --- Hero scroll morph + mouse parallax --- */
  try {
    var hero = $("#hero"), macro = $(".hv-macro"), full = $(".hv-full"),
        copy = $(".hero-copy"), design = $(".hero-design"), visual = $(".hero-visual");
    if (hero && macro) {
      var mx = 0, my = 0;
      if (!reduced) hero.addEventListener("mousemove", function (ev) {
        mx = (ev.clientX / window.innerWidth - 0.5) * 2;
        my = (ev.clientY / window.innerHeight - 0.5) * 2;
      });
      var ticking = false;
      function heroFrame() {
        ticking = false;
        var total = hero.offsetHeight - window.innerHeight;
        var p = total > 0 ? clamp(window.scrollY / total, 0, 1) : 0;
        var zoom = 1.55 - 0.55 * p;
        macro.style.transform = "scale(" + zoom + ") translate(" + (mx * -8) + "px," + (my * -6) + "px)";
        macro.style.animation = "none";
        if (full) {
          full.style.opacity = clamp((p - 0.55) / 0.4, 0, 1);
          full.style.transform = "scale(" + (1.14 - 0.14 * p) + ") translateY(" + (-36 * (1 - p)) + "px)";
        }
        if (copy) {
          copy.style.opacity = clamp(1 - p * 1.7, 0, 1);
          copy.style.transform = "translateY(" + (-70 * p) + "px)";
          copy.style.pointerEvents = p > 0.35 ? "none" : "";
        }
        if (design) {
          var dp = clamp((p - 0.55) / 0.35, 0, 1);
          design.style.opacity = dp;
          design.style.transform = "translateY(-50%) translateX(" + (60 * (1 - dp)) + "px)";
        }
        if (visual) visual.style.transform = "translate(" + (mx * 10) + "px," + (my * 8) + "px)";
      }
      window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(heroFrame); }
      }, { passive: true });
      heroFrame();
    }
  } catch (e) {}

  /* --- Upgrades parallax (headphone travels ~1/3 of band) --- */
  try {
    var up = $("#upgrades"), upImg = $(".up-visual img"), band = $(".horizon-band");
    if (up && upImg) {
      var ut = false;
      function upFrame() {
        ut = false;
        var r = up.getBoundingClientRect();
        var p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height), 0, 1);
        upImg.style.transform = "translateY(" + (26 - 52 * p) + "px) scale(1.06)";
        if (band) band.style.transform = "translateY(" + (40 - 120 * p) + "px)";
      }
      window.addEventListener("scroll", function () {
        if (!ut) { ut = true; requestAnimationFrame(upFrame); }
      }, { passive: true });
      upFrame();
    }
  } catch (e) {}

  /* --- Gestures: pinned scroll scrub (overrides click-only mode when section exists) --- */
  try {
    var gSec = $("#gestures"), gItems = $$(".g-item"), gImg = $("#g-img"), gCap = $("#g-cap"),
        gFill = $("#g-fill"), gDot = $("#g-dot");
    if (gSec && gItems.length && gImg) {
      var cur = -1, manualUntil = 0;
      function showG(n, frac) {
        if (n !== cur) {
          cur = n;
          gItems.forEach(function (it, i) {
            it.classList.toggle("on", i === n);
            it.classList.toggle("done", i < n);
            var bar = it.querySelector(".bar");
            if (bar) bar.style.width = i < n ? "100%" : "0";
          });
          gImg.style.opacity = "0.25";
          var key = gItems[n].getAttribute("data-imgkey");
          var src = (window.SADA_IMG && window.SADA_IMG[key]) || gItems[n].getAttribute("data-img");
          setTimeout(function () {
            gImg.src = src;
            if (window.SADA_SRCSET && window.SADA_SRCSET[key]) gImg.srcset = window.SADA_SRCSET[key];
            gImg.style.opacity = "1";
          }, 120);
          if (gCap) gCap.textContent = gItems[n].getAttribute("data-cap");
        }
        var bar2 = gItems[n].querySelector(".bar");
        if (bar2) bar2.style.width = Math.round(frac * 100) + "%";
        var overall = (n + frac) / gItems.length;
        if (gFill) gFill.style.width = Math.round(overall * 100) + "%";
        if (gDot) gDot.style.left = Math.round(overall * 100) + "%";
      }
      var gt = false;
      function gFrame() {
        gt = false;
        if (Date.now() < manualUntil) return;
        var total = gSec.offsetHeight - window.innerHeight;
        var p = total > 0 ? clamp(-gSec.getBoundingClientRect().top / total, 0, 0.999) : 0;
        var pos = p * gItems.length;
        showG(Math.floor(pos), pos - Math.floor(pos));
      }
      window.addEventListener("scroll", function () {
        if (!gt) { gt = true; requestAnimationFrame(gFrame); }
      }, { passive: true });
      gItems.forEach(function (it, i) {
        it.addEventListener("click", function () {
          manualUntil = Date.now() + 4000;
          showG(i, 0.999);
          var total = gSec.offsetHeight - window.innerHeight;
          var y = gSec.offsetTop + (i / gItems.length) * total + 4;
          window.scrollTo({ top: y, behavior: "smooth" });
        });
      });
      gFrame();
    }
  } catch (e) {}

  /* --- Film overlay (~17s, 5 scenes) --- */
  try {
    var film = $("#film"), openBtn = $("#film-open");
    if (film && openBtn) {
      var scenes = $$(".film-scene", film), cap = $("#film-cap"), fill = $("#film-fill"),
          timeEl = $("#film-time"), playBtn = $("#film-play");
      var caps = (window.SADA_FILM_CAPS || "").split("|");
      var DUR = 17000, per = DUR / scenes.length, t0 = 0, elapsed = 0, playing = false, raf = null, curScene = -1;
      function fmtT(ms) { var s = Math.floor(ms / 1000); return "0:" + (s < 10 ? "0" : "") + s; }
      function render() {
        var idx = Math.min(Math.floor(elapsed / per), scenes.length - 1);
        if (idx !== curScene) {
          curScene = idx;
          scenes.forEach(function (sc, i) { sc.classList.toggle("on", i === idx); });
          if (cap) cap.textContent = caps[idx] || "";
        }
        if (fill) fill.style.width = (elapsed / DUR * 100) + "%";
        if (timeEl) timeEl.textContent = fmtT(elapsed) + " / 0:17";
      }
      function loop(ts) {
        if (!playing) return;
        if (!t0) t0 = ts;
        elapsed = Math.min(elapsed + (ts - t0), DUR); t0 = ts;
        render();
        if (elapsed >= DUR) { playing = false; if (playBtn) playBtn.textContent = "↺"; return; }
        raf = requestAnimationFrame(loop);
      }
      function play() {
        if (elapsed >= DUR) { elapsed = 0; curScene = -1; }
        playing = true; t0 = 0;
        if (playBtn) playBtn.textContent = "❚❚";
        raf = requestAnimationFrame(loop);
      }
      function pause() { playing = false; if (raf) cancelAnimationFrame(raf); if (playBtn) playBtn.textContent = "▶"; }
      openBtn.addEventListener("click", function () {
        film.classList.add("open");
        elapsed = 0; curScene = -1; render(); play();
      });
      function closeFilm() { film.classList.remove("open"); pause(); }
      var closeBtn = $("#film-close");
      if (closeBtn) closeBtn.addEventListener("click", closeFilm);
      film.addEventListener("click", function (ev) { if (ev.target === film) closeFilm(); });
      document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && film.classList.contains("open")) closeFilm(); });
      if (playBtn) playBtn.addEventListener("click", function () { playing ? pause() : play(); });
    }
  } catch (e) {}
})();
