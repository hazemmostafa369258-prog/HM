/* boot.js — يمنع وميض الوضع/اللغة قبل تحميل الصفحة.
   ملف خارجي (بدل inline script) عشان نقدر نطبّق Content-Security-Policy صارم. */
(function () {
	"use strict";
	try {
		var t = localStorage.getItem("theme2");
		var l = localStorage.getItem("lang");
		var d = document.documentElement;
		if (t === "dark" || t === "light") d.setAttribute("data-theme", t);
		if (l === "ar" || l === "en") { d.lang = l; d.dir = l === "ar" ? "rtl" : "ltr"; }
	} catch (e) {}
})();
