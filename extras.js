/* ميل بسيط لصورة الرئيسية مع الماوس — من غير أي رسم لكل فريم */
(function () {
  "use strict";
  if (!matchMedia("(hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var side = document.querySelector(".hero__side"), photo = document.getElementById("photo");
  if (!side || !photo) return;
  side.addEventListener("pointermove", function (e) {
    var r = photo.getBoundingClientRect();
    var x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
    var y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    photo.style.setProperty("--ax", (-y).toFixed(2));
    photo.style.setProperty("--ay", x.toFixed(2));
    photo.style.setProperty("--ang", (Math.hypot(x, y) * 9).toFixed(1) + "deg");
  }, { passive: true });
  side.addEventListener("pointerleave", function () { photo.style.setProperty("--ang", "0deg"); });
})();


