/* زيتون — demo store interactions */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var fmt = function (n) { return n.toLocaleString("en-US") + " ج.م"; };

  /* ---------- art ---------- */
  function art(type, c) {
    if (type === "oil") {
      return '<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="82" y="8" width="36" height="24" rx="6" fill="' + c.dark + '"/><rect x="74" y="28" width="52" height="26" rx="8" fill="' + c.accent + '"/><path d="M92 54h16c0 16 38 26 38 60v54c0 14-12 24-26 24H80c-14 0-26-10-26-24v-54c0-34 38-44 38-60z" fill="' + c.main + '"/><path d="M76 104c0-18 8-30 14-38v112c-8-4-14-12-14-24z" fill="#fff" opacity=".24"/><rect x="66" y="102" width="68" height="64" rx="9" fill="#FBF5E4"/><circle cx="100" cy="119" r="7.5" fill="' + c.dark + '"/><rect x="80" y="134" width="40" height="5" rx="2.5" fill="' + c.accent + '"/><rect x="86" y="145" width="28" height="4" rx="2" fill="' + c.dark + '" opacity=".45"/><rect x="82" y="154" width="36" height="3.4" rx="1.7" fill="' + c.dark + '" opacity=".25"/></svg>';
    }
    if (type === "honey") {
      return '<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="62" y="16" width="76" height="28" rx="9" fill="' + c.dark + '"/><rect x="70" y="20" width="60" height="5" rx="2.5" fill="#fff" opacity=".25"/><rect x="56" y="44" width="88" height="140" rx="24" fill="' + c.main + '"/><rect x="66" y="52" width="14" height="122" rx="7" fill="#fff" opacity=".26"/><rect x="68" y="94" width="64" height="62" rx="9" fill="#FBF5E4"/><path d="M100 104l11 6.4v12.8L100 130l-11-6.8v-12.8z" fill="' + c.accent + '"/><rect x="78" y="138" width="44" height="5" rx="2.5" fill="' + c.dark + '"/><rect x="86" y="147" width="28" height="3.4" rx="1.7" fill="' + c.dark + '" opacity=".4"/></svg>';
    }
    if (type === "pickles") {
      return '<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="64" y="18" width="72" height="26" rx="8" fill="' + c.dark + '"/><rect x="56" y="42" width="88" height="142" rx="20" fill="' + c.main + '" opacity=".55"/><rect x="56" y="42" width="88" height="142" rx="20" fill="none" stroke="' + c.dark + '" stroke-width="5" opacity=".7"/><circle cx="82" cy="88" r="18" fill="' + c.accent + '"/><circle cx="120" cy="104" r="16" fill="' + c.dark + '" opacity=".85"/><circle cx="90" cy="132" r="17" fill="' + c.accent + '"/><circle cx="124" cy="146" r="13" fill="' + c.dark + '" opacity=".7"/><circle cx="76" cy="100" r="4" fill="#fff" opacity=".45"/><circle cx="116" cy="140" r="3.4" fill="#fff" opacity=".4"/><rect x="72" y="52" width="10" height="112" rx="5" fill="#fff" opacity=".35"/><rect x="72" y="112" width="56" height="30" rx="6" fill="#FBF5E4" opacity=".92"/><rect x="82" y="122" width="36" height="4" rx="2" fill="' + c.dark + '"/><rect x="88" y="130" width="24" height="3" rx="1.5" fill="' + c.dark + '" opacity=".4"/></svg>';
    }
    /* dates bowl */
    return '<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="112" rx="66" ry="16" fill="' + c.dark + '" opacity=".28"/><ellipse cx="80" cy="86" rx="19" ry="13" fill="' + c.accent + '" transform="rotate(-18 80 86)"/><ellipse cx="118" cy="84" rx="19" ry="13" fill="' + c.dark + '" transform="rotate(14 118 84)"/><ellipse cx="100" cy="70" rx="18" ry="12" fill="' + c.accent + '" transform="rotate(-6 100 70)"/><ellipse cx="74" cy="80" rx="6" ry="3" fill="#fff" opacity=".35" transform="rotate(-18 74 80)"/><path d="M30 104h140c-3 40-30 66-70 66s-67-26-70-66z" fill="' + c.main + '"/><rect x="24" y="98" width="152" height="14" rx="7" fill="' + c.dark + '"/><path d="M46 126c10 18 26 26 46 28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".25"/></svg>';
  }

  var BG = {
    oil: "radial-gradient(circle at 30% 22%, #f7faea, #d9e6bd)",
    honey: "radial-gradient(circle at 30% 22%, #fff4d9, #f3d99e)",
    pickles: "radial-gradient(circle at 30% 22%, #eff7e0, #cfe2b0)",
    dates: "radial-gradient(circle at 30% 22%, #fcf0e2, #ecd0ae)"
  };
  var PAL = {
    oil: { main: "#3F5B2A", dark: "#233A17", accent: "#C9892B" },
    oil2: { main: "#557A36", dark: "#2B421C", accent: "#D9A441" },
    honey: { main: "#E2A22B", dark: "#7A4E0E", accent: "#FBF5E4" },
    honey2: { main: "#C9892B", dark: "#5E3A0A", accent: "#F3C95B" },
    pickles: { main: "#7A9A3A", dark: "#3F5B2A", accent: "#A9C65A" },
    pickles2: { main: "#C9B23A", dark: "#6B5A14", accent: "#E3D46A" },
    dates: { main: "#B57A3A", dark: "#4A2C14", accent: "#8A4B22" },
    dates2: { main: "#8A5A2B", dark: "#3A2110", accent: "#6E3A18" }
  };

  /* ---------- products ---------- */
  var PRODUCTS = [
    { id: "oil750", cat: "oil", catLabel: "زيوت", name: "زيت زيتون بكر ممتاز", desc: "معصور على البارد · 750 مل", price: 320, old: 380, badge: ["الأكثر مبيعًا", ""], type: "oil", pal: "oil" },
    { id: "oil1l", cat: "oil", catLabel: "زيوت", name: "زيت زيتون بكر — 1 لتر", desc: "حصاد الموسم الجديد · عبوة عائلية", price: 410, old: 0, badge: ["جديد", "badge--new"], type: "oil", pal: "oil2" },
    { id: "honey500", cat: "honey", catLabel: "عسل", name: "عسل سدر جبلي", desc: "طبيعي 100% · 500 جم", price: 450, old: 520, badge: ["خصم 15%", "badge--sale"], type: "honey", pal: "honey" },
    { id: "honey1k", cat: "honey", catLabel: "عسل", name: "عسل نحل بالشمع", desc: "قطف يدوي · 1 كجم", price: 620, old: 0, badge: [], type: "honey", pal: "honey2" },
    { id: "olives700", cat: "pickles", catLabel: "مخللات", name: "زيتون أخضر مخلل", desc: "بلدي بالليمون والزيت · 700 جم", price: 140, old: 0, badge: [], type: "pickles", pal: "pickles" },
    { id: "lemon500", cat: "pickles", catLabel: "مخللات", name: "ليمون مخلل بالزيت", desc: "معتّق 6 شهور · 500 جم", price: 110, old: 0, badge: [], type: "pickles", pal: "pickles2" },
    { id: "dates1k", cat: "dates", catLabel: "تمور", name: "تمر سكري فاخر", desc: "درجة أولى · 1 كجم", price: 180, old: 210, badge: ["الأكثر مبيعًا", ""], type: "dates", pal: "dates" },
    { id: "dates500", cat: "dates", catLabel: "تمور", name: "تمر مجدول ملكي", desc: "حجم جامبو · 500 جم", price: 240, old: 0, badge: ["جديد", "badge--new"], type: "dates", pal: "dates2" }
  ];
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  /* ---------- grid ---------- */
  var grid = $("#grid"), empty = $("#empty"), chips = $("#chips");
  function cardHTML(p) {
    var badge = p.badge && p.badge.length ? '<span class="badge ' + (p.badge[1] || "") + '">' + p.badge[0] + "</span>" : "";
    return '<article class="card" data-cat="' + p.cat + '">' +
      '<div class="card__media bg-' + p.cat + '">' + badge + art(p.type, PAL[p.pal]) + "</div>" +
      '<div class="card__body"><span class="card__cat">' + p.catLabel + "</span>" +
      '<h3 class="card__title">' + p.name + "</h3>" +
      '<p class="card__desc">' + p.desc + "</p>" +
      '<div class="card__foot"><div class="price"><b>' + fmt(p.price) + "</b>" + (p.old ? "<s>" + fmt(p.old) + "</s>" : "") + "</div>" +
      '<button class="add" data-add="' + p.id + '" aria-label="أضف ' + p.name + ' إلى السلة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>';
  }
  function render(cat) {
    var list = PRODUCTS.filter(function (p) { return cat === "all" || p.cat === cat; });
    grid.innerHTML = list.map(cardHTML).join("");
    empty.hidden = list.length > 0;
    /* stagger card entrance */
    [].forEach.call(grid.children, function (c, i) { c.style.setProperty("animation-delay", (i * 55) + "ms"); });
  }
  render("all");
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    [].forEach.call(chips.children, function (x) { x.classList.toggle("is-on", x === b); });
    render(b.dataset.cat);
  });

  /* ---------- toast ---------- */
  var toast = $("#toast"), tTimer = 0;
  function say(msg) {
    toast.textContent = msg; toast.classList.add("is-on");
    clearTimeout(tTimer); tTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  }

  /* ---------- cart ---------- */
  var cart = {}, badge = $("#cartCount"), cartEl = $("#cart"), overlay = $("#overlay");
  var cartBody = $("#cartBody"), subEl = $("#sub"), shipEl = $("#ship"), totalEl = $("#total");
  function count() { return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0); }
  function subtotal() { return Object.keys(cart).reduce(function (n, k) { return n + byId[k].price * cart[k]; }, 0); }
  function syncBadge() {
    var n = count();
    badge.textContent = n;
    badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  }
  function add(id) {
    cart[id] = (cart[id] || 0) + 1;
    syncBadge(); drawCart();
    say("تمت إضافة «" + byId[id].name + "» إلى السلة 🌿");
  }
  function drawCart() {
    var keys = Object.keys(cart);
    if (!keys.length) {
      cartBody.innerHTML = '<p class="cart-empty">سلتك فاضية دلوقتي.<br>اختار حاجة من الحصاد الجديد وارجع هنا 🌿</p>';
    } else {
      cartBody.innerHTML = keys.map(function (k) {
        var p = byId[k], q = cart[k];
        return '<div class="cart-item"><div class="cart-item__thumb bg-' + p.cat + '">' + art(p.type, PAL[p.pal]) + "</div>" +
          '<div class="cart-item__info"><b>' + p.name + "</b><span>" + fmt(p.price) + " × " + q + "</span>" +
          '<div class="qty"><button data-dec="' + k + '" aria-label="تقليل الكمية">−</button><b>' + q + '</b><button data-inc="' + k + '" aria-label="زيادة الكمية">+</button></div></div>' +
          '<button class="cart-item__del" data-del="' + k + '" aria-label="حذف من السلة">✕</button></div>';
      }).join("");
    }
    var s = subtotal(), ship = s === 0 ? 0 : (s >= 500 ? 0 : 45);
    subEl.textContent = fmt(s);
    shipEl.textContent = s === 0 ? "—" : (ship === 0 ? "مجاني 🎉" : fmt(ship));
    totalEl.textContent = fmt(s + ship);
  }
  function openCart(open) {
    cartEl.classList.toggle("is-on", open); overlay.classList.toggle("is-on", open);
    cartEl.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) { var c = $("#cartClose"); if (c) c.focus(); }
  }
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]"); if (!b) return;
    add(b.dataset.add);
  });
  cartBody.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    var id = t.dataset.inc || t.dataset.dec || t.dataset.del;
    if (!id || !cart[id]) return;
    if (t.dataset.inc) cart[id]++;
    else if (t.dataset.dec) { cart[id]--; if (cart[id] <= 0) delete cart[id]; }
    else delete cart[id];
    syncBadge(); drawCart();
  });
  $("#cartBtn").addEventListener("click", function () { openCart(true); });
  $("#cartClose").addEventListener("click", function () { openCart(false); });
  overlay.addEventListener("click", function () { openCart(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") openCart(false); });
  $("#checkout").addEventListener("click", function () {
    if (!count()) { say("السلة فاضية — أضف منتجًا أولًا 🌿"); return; }
    cart = {}; syncBadge(); drawCart(); openCart(false);
    say("تم استلام طلبك بنجاح — هنتواصل معاك لتأكيد العنوان 🚚 (تجربة تجريبية)");
  });
  drawCart();

  /* newsletter */
  var news = $("#news"), email = $("#newsEmail"), msg = $("#newsMsg");
  news.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = "اكتب بريدًا إلكترونيًا صحيحًا من فضلك."; msg.className = "err"; return; }
    msg.className = ""; msg.textContent = "تم الاشتراك بنجاح! كود الخصم: ZAYTOUN10 🌿";
    email.value = "";
  });

  /* header stuck */
  var hdr = $(".hdr");
  function onScroll() { hdr.classList.toggle("is-stuck", scrollY > 8); }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
