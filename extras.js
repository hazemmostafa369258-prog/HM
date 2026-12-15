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

  /* ---------- جزيئات الخلفية ---------- */
  if (!reduce && !doc.querySelector(".bg-dots")) {
    var dots = el("div", "bg-dots");
    dots.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 14; i++) dots.appendChild(el("i"));
    doc.body.insertBefore(dots, doc.body.firstChild);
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

  /* ---------- أشكال هندسية عايمة ---------- */
  if (!reduce && !hero.querySelector(".float-layer")) {
    var layer = el("div", "float-layer");
    layer.setAttribute("aria-hidden", "true");
    for (var s = 1; s <= 12; s++) layer.appendChild(el("span", "fl fl--" + s));
    hero.insertBefore(layer, hero.firstChild);
  }

  /* ---------- أرضية شبكة 3D متحركة ---------- */
  if (!reduce && !hero.querySelector(".floor")) {
    var floor = el("div", "floor");
    floor.setAttribute("aria-hidden", "true");
    floor.appendChild(el("i"));
    hero.insertBefore(floor, hero.firstChild);
  }

  /* ---------- شبات 3D عايمة حوالين الصورة (ديسكتوب) ---------- */
  if (!reduce && desktop && side && !side.querySelector(".hero-chip")) {
    var iconImgs = doc.querySelectorAll(".skill-card__icon img");
    var iconNames = doc.querySelectorAll(".skill-card__name");
    for (var c = 1; c <= 3; c++) {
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

  /* ---------- شبكة Canvas خفيفة (ديسكتوب فقط) ---------- */
  if (!reduce && desktop && !hero.querySelector(".net")) {
    var cv = el("canvas", "net");
    var ctx = cv.getContext("2d");
    if (ctx) {
      cv.setAttribute("aria-hidden", "true");
      hero.insertBefore(cv, hero.firstChild);

      var N = 34, pts = [], w = 0, h = 0, cx = 0, cy = 0, tx = 0, ty = 0;
      var mx = -999, my = -999, run = false, vis = true, last = 0, rt = 0;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      var init = function () {
        w = hero.clientWidth; h = hero.clientHeight;
        cv.width = w * dpr; cv.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cx = tx = w / 2; cy = ty = h / 2; pts = [];
        for (var k = 0; k < N; k++) {
          pts.push({
            x: Math.random() * w, y: Math.random() * h,
            z: 0.35 + Math.random() * 0.65,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            px: 0, py: 0
          });
        }
      };

      var frame = function (t) {
        if (!vis || doc.hidden) { run = false; return; }
        requestAnimationFrame(frame);
        if (t - last < 33) return; /* 30fps بالكتير */
        last = t;
        cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
        var ox = (cx - w / 2) * 0.1, oy = (cy - h / 2) * 0.1;
        ctx.clearRect(0, 0, w, h);
        for (var a = 0; a < N; a++) {
          var p = pts[a];
          p.x += p.vx * p.z; p.y += p.vy * p.z;
          if (p.x < 0 || p.x > w) p.vx = -p.vx;
          if (p.y < 0 || p.y > h) p.vy = -p.vy;
          p.px = p.x + ox * p.z; p.py = p.y + oy * p.z;
        }
        ctx.lineWidth = 1;
        for (var b = 0; b < N; b++) {
          var q1 = pts[b], dd;
          for (var c = b + 1; c < N; c++) {
            var q2 = pts[c];
            dd = Math.hypot(q1.px - q2.px, q1.py - q2.py);
            if (dd < 130) {
              ctx.strokeStyle = "rgba(16,185,129," + ((1 - dd / 130) * 0.42 * Math.min(q1.z, q2.z)).toFixed(3) + ")";
              ctx.beginPath(); ctx.moveTo(q1.px, q1.py); ctx.lineTo(q2.px, q2.py); ctx.stroke();
            }
          }
          dd = Math.hypot(q1.px - mx, q1.py - my);
          if (dd < 160) {
            ctx.strokeStyle = "rgba(16,185,129," + ((1 - dd / 160) * 0.55).toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(q1.px, q1.py); ctx.lineTo(mx, my); ctx.stroke();
          }
          ctx.fillStyle = "rgba(16,185,129," + (0.25 + q1.z * 0.45).toFixed(2) + ")";
          ctx.beginPath(); ctx.arc(q1.px, q1.py, 1.2 + q1.z * 1.8, 0, 6.283); ctx.fill();
        }
      };

      var start = function () {
        if (run || !vis || doc.hidden) return;
        run = true; requestAnimationFrame(frame);
      };

      hero.addEventListener("pointermove", function (e) {
        var box = hero.getBoundingClientRect();
        mx = tx = e.clientX - box.left;
        my = ty = e.clientY - box.top;
      }, { passive: true });
      hero.addEventListener("pointerleave", function () { mx = my = -999; tx = w / 2; ty = h / 2; });
      window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(init, 200); });
      doc.addEventListener("visibilitychange", start);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis) start(); }).observe(hero);
      }
      init(); start();
    }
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
