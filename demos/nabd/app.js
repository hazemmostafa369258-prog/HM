/* نبض — demo clinic dashboard interactions */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* toast */
  var toast = $("#toast"), tTimer = 0;
  function say(msg) {
    toast.textContent = msg; toast.classList.add("is-on");
    clearTimeout(tTimer); tTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  }

  /* counters */
  function fmt(n) { return n.toLocaleString("en-US"); }
  function countUp(el) {
    var target = parseFloat(el.dataset.count), suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = fmt(target) + suf; return; }
    var t0 = performance.now(), dur = 1300;
    function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      var v = Math.round(target * e);
      el.textContent = fmt(v) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  [].forEach.call(document.querySelectorAll("[data-count]"), countUp);

  /* animate bars + progress */
  function bootAnim() {
    [].forEach.call(document.querySelectorAll(".bar i"), function (b) { b.style.setProperty("height", b.dataset.h + "%"); });
    [].forEach.call(document.querySelectorAll(".prog i"), function (p) { p.style.setProperty("width", p.dataset.w + "%"); });
  }
  if (reduce) bootAnim(); else setTimeout(bootAnim, 160);

  /* sidebar nav (cosmetic) */
  var menu = $("#menu"), pageTitle = $("#pageTitle"), pageSub = $("#pageSub");
  var DEFAULT_TITLE = pageTitle.innerHTML, DEFAULT_SUB = pageSub.innerHTML;
  menu.addEventListener("click", function (e) {
    var b = e.target.closest(".menu__item"); if (!b) return;
    [].forEach.call(menu.children, function (x) { x.classList.toggle("is-on", x === b); });
    var page = b.dataset.page;
    if (page === "لوحة التحكم") {
      pageTitle.innerHTML = DEFAULT_TITLE; pageSub.innerHTML = DEFAULT_SUB;
    } else {
      pageTitle.textContent = page;
      pageSub.textContent = "نظرة مختصرة — النسخة التجريبية تعرض لوحة التحكم كاملة.";
      say("تم فتح قسم «" + page + "» (صفحة تجريبية)");
    }
    if (innerWidth < 821) scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  /* appointments: mark as done */
  var appts = $("#appts"), countEl = $("#apptCount");
  function updateCount() {
    countEl.textContent = appts.children.length + " موعدًا";
  }
  appts.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-done]"); if (!btn) return;
    var row = btn.closest(".appt"), badge = $(".badge", row), name = $(".appt__who b", row).textContent;
    if (row.dataset.status === "done") return;
    row.dataset.status = "done";
    badge.className = "badge badge--done"; badge.textContent = "اكتمل";
    say("تم تسجيل حضور «" + name + "» ✓");
  });

  /* search */
  var search = $("#search"), noRes = $("#noRes");
  search.addEventListener("input", function () {
    var q = search.value.trim().toLowerCase(), shown = 0;
    [].forEach.call(appts.children, function (row) {
      var name = $(".appt__who b", row).textContent.toLowerCase();
      var hit = !q || name.indexOf(q) !== -1;
      row.hidden = !hit; if (hit) shown++;
    });
    noRes.hidden = shown > 0 || !q;
  });

  /* add appointment */
  var form = $("#addForm"), pName = $("#pName"), pTime = $("#pTime"), pType = $("#pType"), pDoc = $("#pDoc");
  var AV = ["av-1", "av-2", "av-3", "av-4", "av-5"];
  function time12(v) {
    var parts = (v || "12:00").split(":"), h = parseInt(parts[0], 10), m = parts[1] || "00";
    var pm = h >= 12, h12 = h % 12; if (h12 === 0) h12 = 12;
    return { h: (h12 < 10 ? "0" : "") + h12 + ":" + m, ap: pm ? "م" : "ص" };
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = pName.value.trim();
    if (name.length < 2) { say("اكتب اسم المريض أولًا من فضلك."); pName.focus(); return; }
    var t = time12(pTime.value);
    var row = el("article", "appt"); row.dataset.status = "wait";
    var tm = el("span", "time"); tm.appendChild(document.createTextNode(t.h)); tm.appendChild(el("br")); tm.appendChild(el("small", "", t.ap));
    var av = el("span", "avatar " + AV[appts.children.length % AV.length], name.charAt(0));
    var who = el("div", "appt__who"); who.appendChild(el("b", "", name)); who.appendChild(el("small", "", pType.value + " · " + pDoc.value));
    var badge = el("span", "badge badge--wait", "في الانتظار");
    var btn = el("button", "done-btn", "✓"); btn.setAttribute("data-done", ""); btn.setAttribute("aria-label", "تأكيد الحضور");
    row.appendChild(tm); row.appendChild(av); row.appendChild(who); row.appendChild(badge); row.appendChild(btn);
    appts.insertBefore(row, appts.firstChild);
    updateCount();
    form.reset(); pTime.value = "12:30";
    say("تمت إضافة موعد «" + name + "» الساعة " + t.h + " " + t.ap + " ✓");
    if (search.value) { search.value = ""; [].forEach.call(appts.children, function (r) { r.hidden = false; }); noRes.hidden = true; }
    appts.scrollTop = 0;
  });
  updateCount();
})();
