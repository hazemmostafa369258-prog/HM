/* طبقة الحركة: جزيئات + أشكال عايمة + 3D + Canvas خفيف — كل حاجة بتقف برّه الشاشة */
(function () {
  "use strict";

  var doc = document;
  var hero = doc.querySelector(".hero");
  if (!hero) return;

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hover = matchMedia("(hover: hover)").matches;
  var desktop = matchMedia("(min-width: 761px)").matches;

  function el(tag, cls) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }

  /* ---------- أيقونات اللغات بتقع من فوق لتحت وتطفو ---------- */
  if (!doc.querySelector(".lang-rain")) {
    var rain = el("div", "lang-rain");
    rain.setAttribute("aria-hidden", "true");
    var iconImgs = doc.querySelectorAll(".skill-card__icon img");
    var icons = [];
    for (var ii = 0; ii < iconImgs.length; ii++) {
      var isrc = iconImgs[ii].getAttribute("src");
      if (isrc) icons.push(isrc);
    }
    if (!icons.length) {
      icons = ["html5", "javascript", "typescript", "python", "php", "nextjs", "wordpress"].map(function (n) {
        return "images/skills/" + n + ".svg";
      });
    }
    /* x: مكان أفقي % | t: مدة السقوط ث | d: تأخير ث | w: حجم px | o: شفافية */
    var drops = [
      { x: 4,  t: 22, d: -3,  w: 46, o: .55, i: 0 },
      { x: 11, t: 30, d: -17, w: 34, o: .42, i: 1 },
      { x: 19, t: 25, d: -9,  w: 58, o: .62, i: 2 },
      { x: 27, t: 34, d: -24, w: 38, o: .40, i: 3 },
      { x: 35, t: 20, d: -6,  w: 50, o: .58, i: 4 },
      { x: 43, t: 28, d: -19, w: 42, o: .45, i: 5 },
      { x: 51, t: 23, d: -11, w: 62, o: .60, i: 6 },
      { x: 59, t: 32, d: -27, w: 36, o: .40, i: 0 },
      { x: 67, t: 21, d: -4,  w: 54, o: .58, i: 2 },
      { x: 75, t: 27, d: -14, w: 40, o: .46, i: 4 },
      { x: 82, t: 24, d: -8,  w: 48, o: .55, i: 1 },
      { x: 88, t: 31, d: -22, w: 34, o: .42, i: 3 },
      { x: 94, t: 26, d: -12, w: 56, o: .62, i: 5 },
      { x: 15, t: 36, d: -30, w: 30, o: .38, i: 6 },
      { x: 63, t: 37, d: -32, w: 44, o: .44, i: 3 },
      { x: 46, t: 18, d: -1,  w: 64, o: .65, i: 2 }
    ];
    for (var di = 0; di < drops.length; di++) {
      var dr = drops[di];
      var item = el("span", "lang");
      item.style.cssText = "--x:" + dr.x + "%;--t:" + dr.t + "s;--dl:" + dr.d + "s;--w:" + dr.w + "px;--o:" + dr.o + ";--i:" + dr.i;
      var inner = el("span", "lang__in");
      inner.style.animationDuration = (5.5 + (di % 5) * 1.1) + "s";
      inner.style.animationDelay = (-(di * 1.7)) + "s";
      inner.style.setProperty("--sway", (12 + (di % 4) * 6) + "px");
      inner.style.setProperty("--tilt", (di % 2 ? 1 : -1) * (8 + (di % 3) * 5) + "deg");
      var im = el("img");
      im.src = icons[dr.i % icons.length];
      im.alt = ""; im.loading = "lazy"; im.draggable = false;
      inner.appendChild(im);
      item.appendChild(inner);
      rain.appendChild(item);
    }
    doc.body.insertBefore(rain, doc.body.firstChild);
  }

  /* ---------- مدارات 3D حوالين الصورة ---------- */
  var side = hero.querySelector(".hero__side");
  if (!reduce && side && !side.querySelector(".orbit")) {
    var orbit = el("div", "orbit");
    orbit.setAttribute("aria-hidden", "true");
    for (var r = 1; r <= 3; r++) orbit.appendChild(el("span", "orbit__ring orbit__ring--" + r));
    orbit.appendChild(el("span", "orbit__glow"));
    side.insertBefore(orbit, side.firstChild);
  }

  /* ---------- شبات 3D عايمة حوالين الصورة (ديسكتوب) ---------- */
  if (!reduce && desktop && side && !side.querySelector(".hero-chip")) {
    var iconNames = doc.querySelectorAll(".skill-card__name");
    for (var c = 1; c <= 5; c++) {
      var chip = el("div", "hero-chip hero-chip--" + c);
      chip.setAttribute("aria-hidden", "true");
      var src = iconImgs[c - 1] && iconImgs[c - 1].getAttribute("src");
      if (src) { var im = el("img"); im.src = src; im.alt = ""; im.loading = "lazy"; chip.appendChild(im); }
      var lbl = el("span");
      lbl.textContent = iconNames[c - 1] ? iconNames[c - 1].textContent : "";
      chip.appendChild(lbl);
      side.appendChild(chip);
    }
  }

  /* ---------- مؤشر النزول المتحرك ---------- */
  var heroInner = hero.querySelector(".hero__inner");
  if (!reduce && heroInner && !hero.querySelector(".scroll-cue")) {
    var cue = el("a", "scroll-cue");
    cue.href = "#skills";
    cue.tabIndex = -1;
    cue.setAttribute("aria-hidden", "true");
    cue.appendChild(el("span"));
    heroInner.appendChild(cue);
  }

  /* ---------- هالة الماوس (ديسكتوب فقط) ---------- */
  if (!reduce && hover && desktop && !doc.querySelector(".cursor-glow")) {
    var glow = el("div", "cursor-glow");
    glow.setAttribute("aria-hidden", "true");
    doc.body.appendChild(glow);
    var gx = -999, gy = -999, grafx = 0;
    doc.addEventListener("pointermove", function (e) {
      gx = e.clientX; gy = e.clientY;
      if (grafx) return;
      grafx = 1;
      requestAnimationFrame(function () {
        grafx = 0;
        glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
      });
    }, { passive: true });
  }

  /* ---------- ميل صورة الرئيسية + Parallax بسيط ---------- */
  var photo = doc.getElementById("photo");
  if (side && photo && hover && !reduce) {
    side.addEventListener("pointermove", function (e) {
      var box = photo.getBoundingClientRect();
      var x = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (box.width / 2)));
      var y = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (box.height / 2)));
      photo.style.setProperty("--ax", (-y).toFixed(2));
      photo.style.setProperty("--ay", x.toFixed(2));
      photo.style.setProperty("--ang", (Math.hypot(x, y) * 15).toFixed(1) + "deg");
      photo.style.setProperty("--gx", ((x * 0.5 + 0.5) * 100).toFixed(1) + "%");
      photo.style.setProperty("--gy", ((y * 0.5 + 0.5) * 100).toFixed(1) + "%");
      side.style.setProperty("--px", x.toFixed(2));
      side.style.setProperty("--py", y.toFixed(2));
    }, { passive: true });
    side.addEventListener("pointerleave", function () {
      photo.style.setProperty("--ang", "0deg");
      side.style.setProperty("--px", "0");
      side.style.setProperty("--py", "0");
    });
  }

  /* ---------- إيقاف الحركات برّه الشاشة ---------- */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      hero.classList.toggle("is-paused", !en[0].isIntersecting);
    }).observe(hero);
    var marquee = doc.querySelector(".marquee");
    if (marquee) {
      new IntersectionObserver(function (en) {
        marquee.classList.toggle("is-paused", !en[0].isIntersecting);
      }).observe(marquee);
    }
  }
})();
