/* stage.js — طبقة المسرح: محرر بيكتب نفسه + المختبر التفاعلي + مدار 3D
   + لمسات المغناطيس/الميل + مفاجأة Gold Neon. (كل حاجة بتقف برّه الشاشة) */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hover = matchMedia("(hover: hover)").matches;

  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function isAr() { return root.lang !== "en"; }
  function safeImg(v) {
    if (typeof v !== "string" || !v.trim()) return "";
    try {
      var u = new URL(v.trim(), location.href);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      if (u.origin === location.origin || u.hostname === "cdn.jsdelivr.net") return v.trim();
    } catch (e) {}
    return "";
  }

  /* ==========================================================
     1) محرر الأكواد اللي بيكتب نفسه
     ========================================================== */
  var IDE_FILES = [
    { meta: "TypeScript", lines: [
      [["kw", "import"], ["pl", " { "], ["type", "Developer"], ["pl", " } "], ["kw", "from"], ["pl", " "], ["str", '"./types"'], ["pl", ";"]],
      [["kw", "const"], ["pl", " "], ["fn", "hazem"], ["pl", ": "], ["type", "Developer"], ["pl", " = {"]],
      [["pl", "  "], ["prop", "role"], ["pl", ": "], ["str", '"Full-Stack Web Developer"'], ["pl", ","]],
      [["pl", "  "], ["prop", "stack"], ["pl", ": ["], ["str", '"Next.js"'], ["pl", ", "], ["str", '"TypeScript"'], ["pl", ", "], ["str", '"Python"'], ["pl", "],"]],
      [["pl", "  "], ["prop", "openToWork"], ["pl", ": "], ["num", "true"], ["pl", ","]],
      [["pl", "}; "], ["cm", "// 👋 let's build something"]]
    ]},
    { meta: "TypeScript · data", lines: [
      [["kw", "export"], ["pl", " "], ["kw", "const"], ["pl", " "], ["fn", "skills"], ["pl", " = {"]],
      [["pl", "  "], ["prop", "frontend"], ["pl", ": ["], ["str", '"React"'], ["pl", ", "], ["str", '"Next.js"'], ["pl", ", "], ["str", '"TS"'], ["pl", "],"]],
      [["pl", "  "], ["prop", "backend"], ["pl", " : ["], ["str", '"Python"'], ["pl", ", "], ["str", '"PHP"'], ["pl", ", "], ["str", '"Node"'], ["pl", "],"]],
      [["pl", "  "], ["prop", "cms"], ["pl", "     : ["], ["str", '"WordPress"'], ["pl", ", "], ["str", '"WooCommerce"'], ["pl", "],"]],
      [["pl", "  "], ["prop", "design"], ["pl", "  : ["], ["str", '"UI/UX"'], ["pl", ", "], ["str", '"Motion"'], ["pl", ", "], ["str", '"3D"'], ["pl", "],"]],
      [["pl", "} "], ["kw", "satisfies"], ["pl", " "], ["type", "Stack"], ["pl", "; "], ["cm", "// always shipping"]]
    ]},
    { meta: "TypeScript · featured", lines: [
      [["kw", "const"], ["pl", " "], ["fn", "featured"], ["pl", " = {"]],
      [["pl", "  "], ["prop", "name"], ["pl", ": "], ["str", '"Twisted Lily"'], ["pl", ","]],
      [["pl", "  "], ["prop", "type"], ["pl", ": "], ["str", '"E-Commerce · US"'], ["pl", ","]],
      [["pl", "  "], ["prop", "focus"], ["pl", ": ["], ["str", '"UI/UX"'], ["pl", ", "], ["str", '"Performance"'], ["pl", "],"]],
      [["pl", "  "], ["prop", "result"], ["pl", ": "], ["str", '"Seamless shopping ✦"'], ["pl", ","]],
      [["pl", "  "], ["prop", "live"], ["pl", ": "], ["str", '"twistedlily.com"'], ["pl", ","]],
      [["pl", "}; "], ["cm", "// more on the way"]]
    ]}
  ];
  var TOKEN_CLS = { kw: "t-kw", fn: "t-fn", type: "t-type", str: "t-str", prop: "t-prop", cm: "t-cm", num: "t-num", pl: "" };

  (function initTypingIde() {
    var ide = doc.getElementById("heroIde");
    var code = doc.getElementById("ideCode");
    if (!ide || !code || reduce) return;
    var meta = doc.getElementById("ideMeta"), pos = doc.getElementById("idePos");
    var tabs = ide.querySelectorAll(".ide__tabs span");
    var fileIdx = 0, rows = [], timer = 0, paused = false, visible = true;

    function buildFile(idx) {
      var f = IDE_FILES[idx];
      code.textContent = "";
      rows = [];
      f.lines.forEach(function (line, r) {
        var row = el("div", "ide__row");
        row.appendChild(el("span", "ide__ln", String(r + 1)));
        var body = el("span");
        var tokens = line.map(function (tk) {
          var cls = TOKEN_CLS[tk[0]] || "";
          var sp = el("span", cls);
          body.appendChild(sp);
          return { sp: sp, full: tk[1], len: tk[1].length };
        });
        row.appendChild(body);
        code.appendChild(row);
        rows.push({ row: row, tokens: tokens, total: tokens.reduce(function (a, t) { return a + t.len; }, 0), typed: 0 });
      });
      if (meta) meta.textContent = f.meta;
      tabs.forEach(function (tb, i) { tb.classList.toggle("is-on", i === idx); });
    }

    function paintRow(r, n) {
      var left = n, col = 1;
      for (var i = 0; i < r.tokens.length; i++) {
        var tk = r.tokens[i];
        var take = Math.max(0, Math.min(tk.len, left));
        tk.sp.textContent = tk.full.slice(0, take);
        left -= take;
        col += take;
      }
      return col;
    }

    var lineIdx = 0, charTimer = 0;

    function finishFile() {
      rows.forEach(function (r) { r.row.classList.remove("is-active"); });
      timer = setTimeout(function () {
        fileIdx = (fileIdx + 1) % IDE_FILES.length;
        buildFile(fileIdx);
        lineIdx = 0;
        if (pos) pos.textContent = "Ln 1, Col 1";
        stepLine();
      }, 1700);
    }

    function stepLine() {
      if (paused || !visible) return;
      if (lineIdx >= rows.length) { finishFile(); return; }
      var r = rows[lineIdx];
      r.row.classList.add("is-active");
      charTimer = 0;
      stepChar();
    }

    function stepChar() {
      if (paused || !visible) return;
      var r = rows[lineIdx];
      if (r.typed >= r.total) {
        r.row.classList.remove("is-active");
        lineIdx++;
        timer = setTimeout(stepLine, 150);
        return;
      }
      r.typed++;
      var col = paintRow(r, r.typed);
      if (pos) pos.textContent = "Ln " + (lineIdx + 1) + ", Col " + col;
      var lastChar = "";
      var left = r.typed;
      for (var i = 0; i < r.tokens.length; i++) {
        if (left <= r.tokens[i].len) { lastChar = r.tokens[i].full.charAt(Math.max(0, left - 1)); break; }
        left -= r.tokens[i].len;
      }
      timer = setTimeout(stepChar, lastChar === " " ? 14 : lastChar === "," || lastChar === ";" ? 150 : 24);
    }

    function resume() {
      if (paused || !visible) return;
      clearTimeout(timer);
      if (lineIdx >= rows.length) { stepLine(); return; }
      var r = rows[lineIdx];
      if (r.typed < r.total) { r.row.classList.add("is-active"); stepChar(); } else { stepLine(); }
    }

    buildFile(0);
    if (pos) pos.textContent = "Ln 1, Col 1";
    // ابدأ بعد ما الهيرو يظهر
    timer = setTimeout(stepLine, 700);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (!visible) { clearTimeout(timer); rows.forEach(function (r) { r.row.classList.remove("is-active"); }); }
        else resume();
      }, { threshold: 0.05 }).observe(ide);
    }
    doc.addEventListener("visibilitychange", function () {
      paused = doc.hidden;
      if (paused) { clearTimeout(timer); rows.forEach(function (r) { r.row.classList.remove("is-active"); }); }
      else resume();
    });
  })();

  /* ==========================================================
     1b) ميل الهيرو 3D مع حركة الماوس (المشهد كله بيميل ويتحرك بعمق)
     ========================================================== */
  (function initHeroTilt() {
    var hero = doc.querySelector(".hero"), pin = hero && hero.querySelector(".hero__pin");
    if (!hero || !pin || reduce) return;
    var desktop = hover && matchMedia("(min-width: 901px)").matches;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, dx = 0, dy = 0;

    /* خاصية rotate في CSS بتقبل محور واحد بس، فبنجمع الميل الأفقي والرأسي
       في محور واحد + زاوية (axis-angle) عشان المشهد يلف في الاتجاهين مع بعض. */
    function setRot() {
      var ry = cx * 5 + dx, rx = -cy * 4 + dy;
      if (Math.abs(ry) < 0.02 && Math.abs(rx) < 0.02) { pin.style.setProperty("--rot", "none"); return; }
      var hy = ry * Math.PI / 360, hx = rx * Math.PI / 360;
      var sy = Math.sin(hy), cyy = Math.cos(hy), sx = Math.sin(hx), cxx = Math.cos(hx);
      var qx = cyy * sx, qy = sy * cxx, qz = -sy * sx, qw = cyy * cxx;
      var s = Math.sqrt(Math.max(0, 1 - qw * qw));
      var ang = 2 * Math.atan2(s, qw) * 180 / Math.PI;
      var k = s < 1e-6 ? 0 : ang / s;
      pin.style.setProperty("--rot", (qx * k).toFixed(3) + " " + (qy * k).toFixed(3) + " " + (qz * k).toFixed(3) + " " + ang.toFixed(2) + "deg");
    }
    function tick() {
      raf = 0;
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      pin.style.setProperty("--hx", cx.toFixed(3));
      pin.style.setProperty("--hy", cy.toFixed(3));
      setRot();
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(tick);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    if (desktop) {
      /* ميل ناعم مع حركة الماوس */
      hero.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch" || drag.on) return;
        var r = pin.getBoundingClientRect();
        tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
        ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
        kick();
      }, { passive: true });
      hero.addEventListener("pointerleave", function () { if (drag.on) return; tx = 0; ty = 0; kick(); });
    }

    /* سحب المشهد بالماوس أو الإصبع: لف أفق/رأسي والرجوع بنعومة عند الإفلات */
    var drag = { on: false, id: -1, sx: 0, sy: 0, bx: 0, by: 0 };
    function softLerp(deg) { return 26 * Math.tanh(deg / 26); }
    function applyDrag(ndx, ndy) {
      dx = ndx; dy = ndy;
      pin.style.setProperty("--dx", dx.toFixed(2) + "deg");
      pin.style.setProperty("--dy", dy.toFixed(2) + "deg");
    }
    pin.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      var t = e.target;
      if (t && t.closest && t.closest("a, button, input, textarea, select, .ide, .hero-chip")) return;
      drag.on = true; drag.id = e.pointerId; drag.sx = e.clientX; drag.sy = e.clientY;
      drag.bx = dx; drag.by = dy;
      pin.classList.add("is-dragging");
      try { pin.setPointerCapture(e.pointerId); } catch (err) {}
    });
    pin.addEventListener("pointermove", function (e) {
      if (!drag.on || e.pointerId !== drag.id) return;
      var w = Math.max(360, pin.clientWidth), h = Math.max(360, pin.clientHeight);
      var ox = (e.clientX - drag.sx) / w, oy = (e.clientY - drag.sy) / h;
      applyDrag(softLerp(drag.bx + ox * 120), softLerp(drag.by - oy * 70));
      setRot();
    });
    function endDrag(e) {
      if (!drag.on || (e && e.pointerId !== drag.id)) return;
      drag.on = false; drag.id = -1;
      pin.classList.remove("is-dragging");
      /* الرجوع لوضع الاتزان (الترانزيشن في CSS بيعملها بنعومة) */
      applyDrag(0, 0);
      setRot();
    }
    pin.addEventListener("pointerup", endDrag);
    pin.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", function () { endDrag(); tx = 0; ty = 0; kick(); });
  })();

  /* ==========================================================
     2) المختبر: Playground تفاعلي (CSS tokens → معاينة حية)
     ========================================================== */
  (function initLab() {
    var txt = doc.getElementById("labCode"), prev = doc.getElementById("labPreview");
    var stat = doc.getElementById("labStat"), gutter = doc.getElementById("labGutter");
    if (!txt || !prev) return;
    var LIMITS = {
      "--card-radius": [0, 60, "px"], "--depth": [0, 90, "px"],
      "--tilt": [-40, 40, "deg"], "--glow": [0, 1, ""]
    };
    var COLORS = { "--gold": 1, "--emerald": 1 };
    var DEFAULTS = "--card-radius: 26px;\n--gold: #F6D27A;\n--emerald: #34D399;\n--tilt: 14deg;\n--glow: 0.7;\n--depth: 46px;";
    var PRESETS = {
      gold: DEFAULTS,
      emerald: "--card-radius: 34px;\n--gold: #A7F3D0;\n--emerald: #10B981;\n--tilt: 9deg;\n--glow: 0.55;\n--depth: 36px;",
      neon: "--card-radius: 12px;\n--gold: #FFD166;\n--emerald: #00F5A0;\n--tilt: 22deg;\n--glow: 1;\n--depth: 78px;"
    };
    var lastOk = 0, lastErr = 0;

    function drawGutter() {
      if (!gutter) return;
      var n = txt.value.split(/\r?\n/).length, out = "";
      for (var i = 1; i <= n; i++) out += i + (i < n ? "\n" : "");
      gutter.textContent = out;
    }
    function statText() {
      if (lastErr) return (isAr() ? "⚠ " + lastErr + " سطر محتاج مراجعة" : "⚠ " + lastErr + " line(s) need a look") + " · " + lastOk + " ✓";
      return "✓ compiled · " + lastOk + (isAr() ? " متغيّر" : " vars");
    }
    function applyLab() {
      var text = txt.value, vars = {}, errs = 0, n = 0;
      text.split(/\r?\n/).forEach(function (line) {
        var s = line.trim();
        if (!s || s.indexOf("//") === 0) return;
        var m = s.match(/^(--[a-z-]+)\s*:\s*([^;]+);?\s*$/i);
        if (!m) { errs++; return; }
        var k = m[1].toLowerCase(), v = m[2].trim();
        if (LIMITS[k]) {
          var num = parseFloat(v);
          if (!isFinite(num)) { errs++; return; }
          vars[k] = clamp(num, LIMITS[k][0], LIMITS[k][1]) + LIMITS[k][2];
        } else if (COLORS[k]) {
          if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) { errs++; return; }
          vars[k] = v;
        } else { errs++; return; }
        n++;
      });
      Object.keys(vars).forEach(function (k) { prev.style.setProperty(k, vars[k]); });
      lastOk = n; lastErr = errs;
      if (stat) {
        stat.textContent = statText();
        stat.classList.toggle("is-err", errs > 0);
      }
      drawGutter();
    }
    function preset(name) {
      if (!PRESETS[name]) return;
      txt.value = PRESETS[name];
      doc.querySelectorAll(".lab__preset").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-preset") === name); });
      applyLab();
    }

    txt.addEventListener("input", function () {
      doc.querySelectorAll(".lab__preset").forEach(function (b) { b.classList.remove("is-on"); });
      applyLab();
    });
    txt.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var s = this.selectionStart, en = this.selectionEnd;
        this.value = this.value.slice(0, s) + "  " + this.value.slice(en);
        this.selectionStart = this.selectionEnd = s + 2;
        applyLab();
      }
    });
    txt.addEventListener("scroll", function () { if (gutter) gutter.scrollTop = txt.scrollTop; });
    doc.querySelectorAll(".lab__preset").forEach(function (b) {
      b.addEventListener("click", function () { preset(b.getAttribute("data-preset")); });
    });
    var reset = doc.getElementById("labReset");
    if (reset) reset.addEventListener("click", function () { preset("gold"); });

    // لو المستخدم بدّل اللغة، حدّث نص الحالة
    var lb = doc.getElementById("langBtn");
    if (lb) lb.addEventListener("click", function () { setTimeout(function () { if (stat) stat.textContent = statText(); }, 60); });

    applyLab();
  })();

  /* ==========================================================
     3) مدار التقنيات 3D
     ========================================================== */
  (function initOrbit() {
    var orbit = doc.getElementById("orbit3d");
    if (!orbit) return;
    var skills = (typeof CONFIG !== "undefined" && CONFIG.skills && CONFIG.skills.length) ? CONFIG.skills : null;
    if (!skills) {
      skills = ["html5", "javascript", "typescript", "nextjs", "python", "wordpress", "php"].map(function (n) {
        return { name: n, icon: "images/skills/" + n + ".svg" };
      });
    }
    var n = skills.length;
    skills.forEach(function (s, i) {
      var item = el("span", "orbit3d__item");
      item.style.setProperty("--i", i);
      item.style.setProperty("--n", n);
      var box = el("span", "orbit3d__in");
      var src = safeImg(s.icon);
      if (src) {
        var im = el("img");
        im.src = src; im.alt = ""; im.loading = "lazy"; im.width = 36; im.height = 36;
        if (s.darkInvert) im.className = "invert-dark";
        box.appendChild(im);
      }
      box.appendChild(el("b", "", s.name));
      item.appendChild(box);
      orbit.appendChild(item);
    });

    if (!hover || reduce) return;
    var wrap = orbit.parentElement, dragging = false, startX = 0, angle = 0, base = 0;
    wrap.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true; startX = e.clientX; base = angle;
      wrap.classList.add("is-drag");
      orbit.classList.add("is-manual");
      try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
    });
    wrap.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      angle = base + (e.clientX - startX) * 0.55;
      orbit.style.transform = "rotateX(-10deg) rotateY(" + angle.toFixed(1) + "deg)";
    });
    function stop() {
      if (!dragging) return;
      dragging = false;
      wrap.classList.remove("is-drag");
      orbit.classList.remove("is-manual");
      orbit.style.transform = "";
      angle = 0;
    }
    wrap.addEventListener("pointerup", stop);
    wrap.addEventListener("pointercancel", stop);
    wrap.addEventListener("lostpointercapture", stop);
  })();

  /* ==========================================================
     4) لمسات مغناطيسية + ميل كارت المختبر
     ========================================================== */
  (function initMagnets() {
    if (!hover || reduce) return;
    var sel = "a.btn, .btn-chip, .btn-icon, .showcase__link, .lab__preset, .lab__reset, .copy-btn, .contact-link";
    var last = null;
    function reset(n) {
      if (!n) return;
      n.style.setProperty("--tx", "0px");
      n.style.setProperty("--ty", "0px");
    }
    doc.addEventListener("pointermove", function (e) {
      var t = e.target && e.target.closest ? e.target.closest(sel) : null;
      if (last && last !== t) { reset(last); last = null; }
      if (!t) return;
      var r = t.getBoundingClientRect();
      var mx = e.clientX - (r.left + r.width / 2), my = e.clientY - (r.top + r.height / 2);
      var max = clamp(Math.min(r.width, r.height) * 0.09, 2.5, 7);
      t.style.setProperty("--tx", clamp(mx * 0.24, -max, max).toFixed(1) + "px");
      t.style.setProperty("--ty", clamp(my * 0.3, -max, max).toFixed(1) + "px");
      last = t;
    }, { passive: true });
    doc.addEventListener("pointerleave", function () { reset(last); last = null; });
    window.addEventListener("blur", function () { reset(last); last = null; });

    var stage = doc.querySelector(".lab__stage"), prev = doc.getElementById("labPreview");
    if (stage && prev) {
      stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect();
        var x = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
        var y = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
        prev.style.setProperty("--pry", (x * 10).toFixed(1) + "deg");
        prev.style.setProperty("--prx", (-y * 8).toFixed(1) + "deg");
      }, { passive: true });
      stage.addEventListener("pointerleave", function () {
        prev.style.setProperty("--pry", "0deg");
        prev.style.setProperty("--prx", "0deg");
      });
    }
  })();

  /* ==========================================================
     4b) مشهد العمق 3D: ميل ناعم مع الماوس (الطبقات تلف معاك)
     ========================================================== */
  (function initDepthParallax() {
    if (!hover || reduce) return;
    var stage = doc.querySelector(".depth-stage"), orbit = doc.querySelector(".depth-orbit");
    if (!stage || !orbit) return;
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var x = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      var y = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
      orbit.style.setProperty("--mx", x.toFixed(3));
      orbit.style.setProperty("--my", y.toFixed(3));
    }, { passive: true });
    stage.addEventListener("pointerleave", function () {
      orbit.style.setProperty("--mx", "0");
      orbit.style.setProperty("--my", "0");
    });
  })();

  /* ==========================================================
     5) مفاجأة Gold Neon: اكتب gold في أي مكان (أو Ctrl+Shift+G)
     ========================================================== */
  (function initNeon() {
    var buf = "";
    function toast(msg) {
      var n = doc.querySelector(".toast");
      if (!n) { n = el("div", "toast"); n.setAttribute("role", "status"); n.setAttribute("aria-live", "polite"); doc.body.appendChild(n); }
      n.textContent = msg; n.classList.add("is-on");
      clearTimeout(n._t); n._t = setTimeout(function () { n.classList.remove("is-on"); }, 2200);
    }
    function toggle() {
      var on = root.classList.toggle("gold-mode");
      toast(isAr() ? (on ? "✦ وضع Gold Neon اتشغّل" : "✦ وضع Gold Neon اتقفل") : (on ? "✦ Gold Neon mode on" : "✦ Gold Neon mode off"));
      return on;
    }
    window.__hmToggleNeon = toggle;
    doc.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "g" || e.key === "G")) {
        e.preventDefault(); buf = ""; toggle(); return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.key && e.key.length === 1) {
        buf = (buf + e.key.toLowerCase()).slice(-4);
        if (buf === "gold") { buf = ""; toggle(); }
      }
    });
  })();
})();
