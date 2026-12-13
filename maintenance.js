/* maintenance.js — فورم التواصل في صفحة التحديث */
(function () {
  "use strict";

  var form = document.getElementById("contactForm");
  var msg = document.getElementById("formMsg");
  var btn = form ? form.querySelector('button[type="submit"]') : null;
  if (!form) return;

  function say(text, cls) {
    msg.textContent = text;
    msg.className = "form__msg" + (cls ? " " + cls : "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();

    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      say("من فضلك املأ كل الحقول بشكل صحيح.", "is-error");
      return;
    }

    say("جاري الإرسال...");
    if (btn) btn.disabled = true;

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        website: form.elements.website ? form.elements.website.value : ""
      })
    })
      .then(function (r) {
        if (r.status === 429) throw new Error("rate");
        if (!r.ok) throw new Error("fail");
        form.reset();
        say("تم الإرسال، شكراً ليك! هنرد عليك قريب.", "is-ok");
      })
      .catch(function (err) {
        say(err && err.message === "rate"
          ? "محاولات كتير، استنى شوية وجرّب تاني."
          : "حصل خطأ، جرّب تاني.", "is-error");
      })
      .then(function () {
        if (btn) btn.disabled = false;
      });
  });
})();
