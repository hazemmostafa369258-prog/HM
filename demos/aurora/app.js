/* Aurora — demo landing interactions */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* header stuck state */
  var hdr = document.querySelector(".hdr");
  function onScroll() { hdr.classList.toggle("is-stuck", scrollY > 12); }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile nav */
  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }

  /* reveal on scroll */
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  if (!("IntersectionObserver" in window) || reduce) {
    reveals.forEach(function (n) { n.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, siblings = [].slice.call(el.parentElement.children).filter(function (x) { return x.classList.contains("reveal"); });
        el.style.setProperty("transition-delay", Math.min(siblings.indexOf(el), 5) * 70 + "ms");
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (n) { io.observe(n); });
  }

  /* animated counters */
  function fmt(n, dec) {
    return n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function runCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    var target = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    var pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (el.dataset.dir) el.dir = el.dataset.dir;
    if (reduce) { el.textContent = pre + fmt(target, dec) + suf; return; }
    var t0 = performance.now(), dur = 1500;
    function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(target * e, dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = [].slice.call(document.querySelectorAll("[data-count]"));
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.4 });
    counters.forEach(function (n) { cio.observe(n); });
  } else counters.forEach(runCount);

  /* billing toggle */
  var billing = document.getElementById("billing");
  if (billing) {
    var prices = [].slice.call(document.querySelectorAll(".price b"));
    billing.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      [].forEach.call(billing.children, function (x) { x.classList.toggle("is-on", x === b); });
      billing.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var mode = b.dataset.mode === "y" ? "y" : "m";
      prices.forEach(function (p) {
        var v = p.dataset[mode]; if (v == null) return;
        p.style.setProperty("opacity", "0");
        setTimeout(function () { p.textContent = "$" + v; p.style.setProperty("opacity", "1"); }, 140);
      });
    });
  }

  /* smooth anchor scroll fallback for reduced motion */
  if (reduce) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute("href"); if (id.length < 2) return;
      var t = document.querySelector(id); if (!t) return;
      e.preventDefault(); t.scrollIntoView();
    });
  }
})();
