/* app.js — المنطق: اللغة، الوضع، العدادات، رسم المهارات والمشاريع، الفورم */
(function () {
	"use strict";

	if (typeof CONFIG === "undefined") {
		document.body.insertAdjacentHTML("afterbegin",
			'<p style="padding:20px;color:#f87171">config.js مش متحمّل. اتأكد إنه في نفس الفولدر.</p>');
		return;
	}
	var C = CONFIG;
	var root = document.documentElement;

	/* ---------- نصوص الواجهة ---------- */
	var T = {
		ar: {
			skip: "تخطّي إلى المحتوى", nav_home: "الرئيسية", nav_services: "الخدمات", nav_skills: "المهارات", nav_projects: "المشاريع", nav_lab: "المختبر", nav_contact: "تواصل معي",
			cta_contact: "تواصل معي مباشرة", cta_projects: "استعراض المشاريع",
			services_chapter: "01 — الخدمات",
			services_title: "تطوير واجهات وتطبيقات ويب عملية.",
			services_sub: "تركيزي الأساسي Next.js وTypeScript؛ أختار الأدوات حسب احتياج المشروع ونطاقه.",
			trust1_t: "تطوير ويب", trust1_s: "حسب نطاق المشروع",
			trust2_t: "أداء أولًا", trust2_s: "لا أذكر أرقامًا دون قياس موثق",
			trust3_t: "قابل للتوسع", trust3_s: "تفاصيل التنفيذ حسب كل مشروع",
			trust4_t: "عربي + إنجليزي", trust4_s: "تجربة ثنائية اللغة",
			srv1_t: "تطبيقات ويب متكاملة", srv1_d: "بناء واجهات تفاعلية وصفحات منتجات وتطبيقات ويب باستخدام Next.js وTypeScript، مع توضيح نطاق التسليم لكل مشروع.",
			srv2_t: "منصات تعليمية وأنظمة إدارة", srv2_d: "تنظيم المحتوى والبيانات في واجهات ولوحات تحكم تسهّل الوصول إلى المهام والمعلومات.",
			srv3_t: "ووردبريس و PHP", srv3_d: "إنشاء أو تخصيص مواقع WordPress وWooCommerce عندما تكون إدارة المحتوى من لوحة تحكم مناسبة للمشروع.",
			srv4_t: "تجربة المستخدم والأداء", srv4_d: "مراجعة تدفق الصفحات والتجاوب وإتاحة الاستخدام؛ وتُذكر نتائج السرعة فقط عند توفر قياسات فعلية.",
			services_cta_text: "عندك فكرة أو مشروع؟ خلينا نحوّلها لمنتج رقمي متكامل.",
			services_cta_btn: "ابدأ مشروعك",
			depth_chapter: "04 — العمق",
			depth_title: "شغل بيطلع من الشاشة.",
			depth_sub: "كمّل نزول وشوف الطبقات بتتفتح قدامك: فكرة، تصميم، واجهة، خلفية، وإطلاق.",
			depth_caption: "اسكرول لتشوف كل طبقة بتطلع من الشاشة",
			dl1_t: "الفكرة", dl1_s: "Strategy & UX",
			dl2_t: "التصميم", dl2_s: "UI / UX / Motion",
			dl3_t: "الواجهة", dl3_s: "Next.js · TypeScript",
			dl4_t: "الخلفية", dl4_s: "Python · APIs · Data",
			dl5_t: "الإطلاق", dl5_s: "Deploy · Speed · SEO",
			dc_t: "منتجك الرقمي", dc_s: "Live · Fast · Scalable",
			skills_title: "المهارات والتقنيات", skills_sub: "الأدوات واللغات اللي بشتغل بيها.",
			projects_title: "المشاريع والأعمال", projects_sub: "نماذج من اللي اشتغلت عليه.", projects_empty: "المشاريع هتتضاف قريباً.",
			contact_title: "تواصل معي", back_top: "للأعلى ↑",
			done: "منتهي", progress: "قيد التنفيذ", live: "المعاينة", repo: "الكود", unit: "ي",
			more: "المزيد من التفاصيل", modal_close: "إغلاق", modal_project: "مشروع",
			modal_role: "دوري في المشروع", modal_features: "أبرز ما تم تنفيذه",
			modal_outcome: "الأثر", modal_tech: "التقنيات المستخدمة", modal_status: "الحالة",
			whatsapp: "واتساب", email: "البريد الإلكتروني", copy: "نسخ", copied: "تم النسخ",
			lab_chapter: "06 — المختبر",
			lab_title: "جرّب السحر بنفسك.",
			lab_sub: "مختبر صغير للواجهة: غيّر قيم التصميم وشوف النتيجة فورًا — من غير ما تسيب الصفحة.",
			lab_live: "مباشر",
			lab_reset: "استرجاع",
			orbit_chapter: "مدار التقنيات",
			skills_swipe: "اسحب لاستكشاف المزيد ←",
			cmd_group: "أوامر", cmd_nav: "تنقّل", cmd_select: "اختيار", cmd_close: "إغلاق", cmd_open: "فتح",
			cmd_ph: "اكتب أمر… مثال: hire", cmd_empty: "مفيش نتائج",
			hero_st_eyebrow: "ليس مجرد بورتفوليو",
			hero_big_a: "كود يُكتب بهدوء.",
			hero_big_b: "تجربة تُحس كالسحر.",
			hero_st_sub: "Full-Stack · Next.js · TypeScript",
			idea_chapter: "المبدأ",
			idea_line1: "التقنية لما تتحس إنها",
			idea_em: "بديهية.",
			idea_line2: "وقتها بتبقى سحر.",
			idea_text: "من أول ضغطة زر لآخر تفصيلة في الأداء — كل سطر كود وكل حركة ليها سبب: تجربة سريعة، واضحة، ومريحة.",
			p1_title: "تجربة أولًا", p1_desc: "تصميم نظيف وواضح، بيفهم المستخدم من غير ما يفكّر.",
			p2_title: "أداء محسوب", p2_desc: "سرعة حقيقية وإحساس فوري — مش مجرد أرقام في تقرير.",
			p3_title: "كود قابل للتوسع", p3_desc: "أساس منظم يسهل تطويره وتوسيعه مع نمو المشروع.",
			skills_chapter: "02 — الترسانة",
			projects_chapter: "03 — مختارات",
			highlights_kicker: "داخل المشروع",
			highlights_title: "تفاصيل بتفرق.",
			hl1_title: "تصميم يفهم المستخدم", hl1_desc: "واجهة وتجربة تسوق واضحة بتخلّي اختيار العطر أسهل وأمتع.",
			hl2_title: "قياس عند توفره", hl2_desc: "لا أذكر تحسنًا في السرعة دون قياسات قابلة لإعادة الاختبار.",
			hl3_title: "رحلة تسوق متكاملة", hl3_desc: "من استكشاف المنتجات لحد إتمام الشراء — تجربة سلسة على كل المقاسات.",
			process_chapter: "05 — الطريقة",
			process_title: "حسب نطاق المشروع.",
			process_sub: "أربع خطوات واضحة، من غير تعقيد.",
			step1_title: "الفكرة", step1_desc: "أبدأ بفهم المشكلة والهدف: مين المستخدم وإيه اللي محتاجه فعلًا؟ وبعدها برسم خطة واضحة قبل أول سطر كود.",
			step2_title: "التصميم", step2_desc: "واجهة نظيفة وبديهية وتسلسل بصري مرتاح — تفاصيل صغيرة بتخلي التجربة تحس إنها طبيعية من أول نظرة.",
			step3_title: "البناء", step3_desc: "كود منظم وقابل للتوسع، مكوّنات قابلة لإعادة الاستخدام، وأداء محسوب من البداية مش حل بعدين.",
			step4_title: "الإطلاق", step4_desc: "اختبار على كل المقاسات، تحسين سرعة حقيقي، ثم متابعة وتطوير مستمر بعد النشر.",
			contact_chapter: "07 — لنبدأ",
			contact_title: "خلينا نبني حاجة استثنائية.",
			contact_lead: "عندك فكرة أو مشروع؟ ابعت رسالة وهرد عليك في أسرع وقت.",
			role_frontend: "الواجهة", role_framework: "إطار عمل", role_backend: "الخلفية", role_cms: "إدارة محتوى", role_tech: "تقنية"
		},
		en: {
			skip: "Skip to content", nav_home: "Home", nav_services: "Services", nav_skills: "Skills", nav_projects: "Projects", nav_lab: "Lab", nav_contact: "Contact",
			cta_contact: "Contact me directly", cta_projects: "View projects",
			services_chapter: "01 — Services",
			services_title: "Practical web interfaces and applications.",
			services_sub: "One technical partner across every stage — from the first idea to launch and growth.",
			trust1_t: "Web development", trust1_s: "Scoped project delivery",
			trust2_t: "Performance first", trust2_s: "No figures without measured evidence",
			trust3_t: "Built to scale", trust3_s: "Implementation details per project",
			trust4_t: "Arabic + English", trust4_s: "Bilingual experience",
			srv1_t: "Full-stack web applications", srv1_d: "Interactive interfaces, product pages and web applications built with Next.js and TypeScript, with delivery scope stated per project.",
			srv2_t: "Learning platforms & management systems", srv2_d: "Organize content and data in interfaces that help people reach tasks and information more easily.",
			srv3_t: "WordPress & PHP", srv3_d: "Create or customize WordPress and WooCommerce sites when a content-management dashboard fits the project.",
			srv4_t: "UX & performance", srv4_d: "Review page flows, responsiveness and accessibility; report speed results only when measured evidence is available.",
			services_cta_text: "Have an idea or a project? Let's turn it into a complete digital product.",
			services_cta_btn: "Start your project",
			depth_chapter: "04 — Depth",
			depth_title: "Work that steps out of the screen.",
			depth_sub: "Keep scrolling to watch the layers open up in front of you: idea, design, interface, backend and launch.",
			depth_caption: "Scroll to watch every layer pop out of the screen",
			dl1_t: "The idea", dl1_s: "Strategy & UX",
			dl2_t: "The design", dl2_s: "UI / UX / Motion",
			dl3_t: "The interface", dl3_s: "Next.js · TypeScript",
			dl4_t: "The backend", dl4_s: "Python · APIs · Data",
			dl5_t: "The launch", dl5_s: "Deploy · Speed · SEO",
			dc_t: "Your digital product", dc_s: "Live · Fast · Scalable",
			skills_title: "Skills & Technologies", skills_sub: "The tools and languages I work with.",
			projects_title: "Projects & Work", projects_sub: "Selected things I've built.", projects_empty: "Projects coming soon.",
			contact_title: "Contact me", back_top: "Back to top ↑",
			done: "Completed", progress: "In progress", live: "Live demo", repo: "Source", unit: "d",
			more: "More details", modal_close: "Close", modal_project: "Project",
			modal_role: "My role", modal_features: "Key features",
			modal_outcome: "Outcome", modal_tech: "Tech stack", modal_status: "Status",
			whatsapp: "WhatsApp", email: "Email", copy: "Copy", copied: "Copied",
			lab_chapter: "06 — The Lab",
			lab_title: "Try the magic yourself.",
			lab_sub: "A tiny UI lab: tweak the design tokens and watch the result update live — without leaving the page.",
			lab_live: "Live",
			lab_reset: "Reset",
			orbit_chapter: "3D stack orbit",
			skills_swipe: "Swipe to explore more →",
			cmd_group: "Commands", cmd_nav: "Navigate", cmd_select: "Select", cmd_close: "Close", cmd_open: "Open",
			cmd_ph: "Type a command… e.g. hire", cmd_empty: "No results",
			hero_st_eyebrow: "Not just a portfolio",
			hero_big_a: "Code written calmly.",
			hero_big_b: "An experience that feels like magic.",
			hero_st_sub: "Full-Stack · Next.js · TypeScript",
			idea_chapter: "The mindset",
			idea_line1: "When technology feels",
			idea_em: "effortless.",
			idea_line2: "It becomes magic.",
			idea_text: "From the first tap to the last performance detail — every line of code and every motion has a reason: fast, clear, and effortless.",
			p1_title: "Experience first", p1_desc: "Clean, clear design that users understand without thinking.",
			p2_title: "Performance by default", p2_desc: "Real speed and an instant feel — not just numbers in a report.",
			p3_title: "Built to scale", p3_desc: "A tidy foundation that grows easily with the product.",
			skills_chapter: "02 — The stack",
			projects_chapter: "03 — Selected work",
			highlights_kicker: "Inside the project",
			highlights_title: "Details that matter.",
			hl1_title: "Design that understands", hl1_desc: "A clear shopping UI/UX that makes discovering a fragrance easier and more enjoyable.",
			hl2_title: "Measured performance when available", hl2_desc: "No performance figures are claimed without repeatable measurements.",
			hl3_title: "A seamless journey", hl3_desc: "From product discovery to checkout — smooth across every screen size.",
			process_chapter: "05 — The process",
			process_title: "Scoped project delivery.",
			process_sub: "Four clear steps. No noise.",
			step1_title: "The idea", step1_desc: "I start by understanding the problem and the goal: who is the user, and what do they really need? Then I map a clear plan before the first line of code.",
			step2_title: "The design", step2_desc: "A clean, intuitive interface and comfortable visual rhythm — small details that make the experience feel natural at first glance.",
			step3_title: "The build", step3_desc: "Organized, scalable code, reusable components, and performance engineered from day one — not patched later.",
			step4_title: "The launch", step4_desc: "Testing on every screen, real speed optimization, then ongoing care and iteration after shipping.",
			contact_chapter: "07 — Let's talk",
			contact_title: "Let's build something extraordinary.",
			contact_lead: "Have an idea or a project? Send a message and I'll get back to you soon.",
			role_frontend: "Frontend", role_framework: "Framework", role_backend: "Backend", role_cms: "CMS", role_tech: "Tech"
		}
	};

	var lang = "ar", theme = "dark";
	try {
		var savedLang = localStorage.getItem("lang"), savedTheme = localStorage.getItem("theme2");
		lang = (savedLang === "ar" || savedLang === "en") ? savedLang : (C.site.defaultLang === "en" ? "en" : "ar");
		theme = (savedTheme === "dark" || savedTheme === "light") ? savedTheme : (C.site.defaultTheme === "light" ? "light" : "dark");
	} catch (e) {}

	function t(k) { return T[lang][k] || k; }
	function L(o) { return o ? (o[lang] || o.ar || o.en || "") : ""; }
	function $(id) { return document.getElementById(id); }
	function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

	/* ---------- تحقق من الروابط القادمة من config.js ----------
	   منع javascript: / data: / vbscript: (Stored XSS) حتى لو اتعدّل config من اللوحة. */
	function safeUrl(v, mode) {
		if (typeof v !== "string" || !v.trim()) return "";
		var s = v.trim(), u;
		try { u = new URL(s, location.href); } catch (e) { return ""; }
		var p = u.protocol;
		if (mode === "image") {
			if ((p === "http:" || p === "https:") && (u.origin === location.origin || u.hostname === "cdn.jsdelivr.net")) return s;
			if (p === "file:") return s; // للتجربة المحلية بس
			return "";
		}
		if (mode === "mailto") return p === "mailto:" ? s : "";
		if (p === "http:" || p === "https:") return s;
		return "";
	}

	/* ---------- العدادات ---------- */
	var timers = [];
	function pad(n) { return (n < 10 ? "0" : "") + n; }
	function fmt(ms) {
		var s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
		return d + t("unit") + " " + pad(h) + ":" + pad(m) + ":" + pad(s % 60);
	}
	function addTimer(node, iso, onEnd) { timers.push({ node: node, end: Date.parse(iso), onEnd: onEnd, done: false }); }
	function tick() {
	  var now = Date.now();
	  timers.forEach(function (x) {
	    if (x.done) return;
	    var left = x.end - now;
	    if (left <= 0) {
	      x.done = true;
	      x.node.parentElement.hidden = true;
	      if (x.onEnd) x.onEnd();
	    } else { x.node.textContent = fmt(left); }
	  });
	}
	function futureDate(iso) { var d = Date.parse(iso || ""); return !isNaN(d) && d > Date.now(); }

	/* ---------- الحالة ---------- */
	function renderStatus() {
	  var s = C.status, busy = s.state === "busy";
	  var hasDate = !!s.availableAgainAt && !isNaN(Date.parse(s.availableAgainAt));
	  if (busy && hasDate && !futureDate(s.availableAgainAt)) busy = false;
	  var key = busy ? "busy" : "available";
	  $("status").dataset.state = key;
	  $("brandDot").dataset.state = key;
	  $("statusText").textContent = L(s.text[key]);
	  var box = $("statusCountdown");
	  if (busy && futureDate(s.availableAgainAt)) {
	    box.hidden = false;
	    $("statusCountdownLabel").textContent = L(s.countdownLabel);
	    addTimer($("statusCountdownTime"), s.availableAgainAt, renderStatus);
	  } else { box.hidden = true; }
	  $("contactStatusText").textContent = L(s.contactText);
	}

	/* ---------- الصورة ---------- */
	function renderPhoto() {
		var box = $("photo"); box.textContent = "";
		var src = safeUrl(C.profile.photo, "image");
		if (src) {
			var img = el("img"); img.src = src; img.alt = L(C.profile.name); img.width = 320; img.height = 320;
			img.loading = "eager"; img.decoding = "async";
			if ("fetchPriority" in img) img.fetchPriority = "high";
			img.onerror = function () { box.textContent = ""; box.appendChild(initials()); };
			box.appendChild(img);
		} else { box.appendChild(initials()); }
	}
	function initials() {
		var w = (C.profile.name.en || "").trim().split(/\s+/).slice(0, 2);
		return el("span", "photo__initials", w.map(function (x) { return x.charAt(0).toUpperCase(); }).join("") || "•");
	}

	/* ---------- المهارات ---------- */
	var SKILL_ROLES = { "html": "role_frontend", "javascript": "role_frontend", "typescript": "role_frontend", "next.js": "role_framework", "react": "role_frontend", "python": "role_backend", "wordpress": "role_cms", "php": "role_backend" };
	function renderSkills() {
		var g = $("skillsTrack"); if (!g) return;
		g.textContent = "";
		C.skills.forEach(function (s, i) {
			var card = el("article", "skill-panel"), icon = safeUrl(s.icon, "image");
			if (icon) {
				var gh = el("img", "skill-panel__ghost" + (s.darkInvert ? " invert-dark" : ""));
				gh.src = icon; gh.alt = ""; gh.loading = "lazy"; gh.width = 260; gh.height = 260;
				card.appendChild(gh);
			}
			var top = el("div", "skill-panel__top");
			top.appendChild(el("span", "skill-panel__num", (i < 9 ? "0" : "") + (i + 1)));
			top.appendChild(el("span", "skill-panel__role", t(SKILL_ROLES[s.name.toLowerCase()] || "role_tech")));
			card.appendChild(top);
			var ic = el("div", "skill-card__icon"), img = el("img", s.darkInvert ? "invert-dark" : "");
			if (icon) { iconFallback(img); img.src = icon; } else { img.style.visibility = "hidden"; }
			img.alt = s.name; img.loading = "lazy"; img.width = 48; img.height = 48;
			ic.appendChild(img); card.appendChild(ic);
			card.appendChild(el("h3", "skill-panel__name skill-card__name", s.name));
			card.appendChild(el("p", "skill-panel__desc skill-card__desc", L(s.desc)));
			g.appendChild(card);
		});
	}

	/* ---------- المشاريع ---------- */
	function link(href, text, cls) {
		var safe = safeUrl(href, "link");
		if (!safe) return null;
		var a = el("a", cls || "", text); a.href = safe; a.target = "_blank"; a.rel = "noopener noreferrer"; return a;
	}
	function renderProjects() {
		var g = $("projectsGrid"); g.textContent = "";
		$("projectsEmpty").hidden = C.projects.length > 0;
		var hl = $("workHighlights"); if (hl) hl.hidden = C.projects.length === 0;
		C.projects.forEach(function (p, idx) {
			var card = el("article", "showcase");
			var imgSrc = safeUrl(p.image, "image");
			var liveUrl = p.links && safeUrl(p.links.live, "link");
			var host = liveUrl ? liveUrl.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/.*$/, "") : "";
			var sticky = el("div", "showcase__sticky"), frame = el("div", "showcase__frame");
			var chrome = el("div", "showcase__chrome"), dots = el("span", "ide__dots");
			for (var d = 0; d < 3; d++) dots.appendChild(el("i"));
			chrome.appendChild(dots);
			chrome.appendChild(el("span", "showcase__url", host || "preview"));
			chrome.appendChild(el("span", "showcase__chrome-dot"));
			frame.appendChild(chrome);
			var media = el("div", "showcase__media");
			if (imgSrc) {
				var img = el("img", "showcase__img"); img.src = imgSrc; img.alt = L(p.title); img.loading = "lazy"; img.width = 720; img.height = 450; img.decoding = "async";
				img.onerror = function () { img.remove(); media.classList.add("is-empty"); };
				media.appendChild(img);
			} else media.classList.add("is-empty");
			if (!imgSrc) media.appendChild(el("span", "showcase__ph", "< />"));
			frame.appendChild(media); sticky.appendChild(frame);
			var pMeta = p.meta && (p.meta[lang] || p.meta.ar || p.meta.en);
			if (pMeta && pMeta.length) {
				pMeta.slice(0, 2).forEach(function (m, mi) {
					var fl = el("span", "showcase__float showcase__float--" + (mi === 0 ? "a" : "b"), m);
					fl.setAttribute("aria-hidden", "true");
					sticky.appendChild(fl);
				});
			}
			card.appendChild(sticky);

			var info = el("div", "showcase__info");
			info.appendChild(el("span", "showcase__index", "FEATURED — " + (idx < 9 ? "0" : "") + (idx + 1)));
			var prog = p.status === "in-progress", badge = el("span", "showcase__status", prog ? t("progress") : t("done"));
			badge.dataset.state = prog ? "in-progress" : "done";
			var top = el("div", "showcase__top");
			top.appendChild(el("h3", "showcase__title", L(p.title))); top.appendChild(badge);
			info.appendChild(top);
			info.appendChild(el("p", "showcase__desc", L(p.description)));
			if (p.tech && p.tech.length) {
				var tech = el("div", "showcase__tech");
				p.tech.forEach(function (x) { tech.appendChild(el("span", "chip", x)); });
				info.appendChild(tech);
			}
			if (prog && futureDate(p.finishAt)) {
				var cd = el("div", "project-countdown"), tm = el("span", "project-countdown__time"); tm.dir = "ltr";
				cd.appendChild(el("span", "", L(C.countdownProjectLabel))); cd.appendChild(tm); info.appendChild(cd); addTimer(tm, p.finishAt);
			}
			var ls = el("div", "showcase__links");
			var live = p.links && link(p.links.live, t("live"), "showcase__link showcase__link--live"); if (live) ls.appendChild(live);
			var more = el("button", "showcase__link showcase__link--more", t("more"));
			more.type = "button"; more.dataset.projectIdx = String(idx);
			more.setAttribute("aria-haspopup", "dialog");
			ls.appendChild(more);
			var repo = p.links && link(p.links.repo, t("repo"), "showcase__link"); if (repo) ls.appendChild(repo);
			if (ls.children.length) info.appendChild(ls);
			card.appendChild(info); g.appendChild(card);
		});
	}

	/* ---------- نافذة تفاصيل المشروع ---------- */
	var pmEl = $("projectModal"), pmContent = $("projectModalContent"), pmClose = $("projectClose");
	var pmDialog = pmEl ? pmEl.querySelector(".project-modal__dialog") : null;
	var pmLastFocus = null, pmTimer = 0;
	function closeProjectModal() {
		if (!pmEl || pmEl.hidden) return;
		pmEl.classList.remove("is-open");
		document.body.classList.remove("modal-open");
		clearTimeout(pmTimer);
		pmTimer = setTimeout(function () { pmEl.hidden = true; }, 220);
		if (pmLastFocus && pmLastFocus.focus) {
			try { pmLastFocus.focus({ preventScroll: true }); } catch (e) { pmLastFocus.focus(); }
		}
		pmLastFocus = null;
	}
	function pmSection(title) {
		var s = el("section", "pm-section");
		s.appendChild(el("h4", "pm-section__title", title));
		return s;
	}
	function renderProjectModal(p, idx, imgSrc, liveUrl) {
		pmContent.textContent = "";
		var d = (p.details && (p.details[lang] || p.details.ar || p.details.en)) || {};
		var hero = el("div", "pm-hero");
		if (imgSrc) {
			var img = el("img", "pm-hero__img");
			img.src = imgSrc; img.alt = L(p.title); img.decoding = "async";
			hero.appendChild(img);
		}
		var head = el("div", "pm-hero__head");
		head.appendChild(el("span", "pm-hero__kicker", t("modal_project") + " — " + (idx < 9 ? "0" : "") + (idx + 1)));
		var row = el("div", "pm-hero__row");
		var h3 = el("h3", "pm-title", L(p.title)); h3.id = "pmTitle";
		var prog = p.status === "in-progress";
		var badge = el("span", "showcase__status", prog ? t("progress") : t("done"));
		badge.dataset.state = prog ? "in-progress" : "done";
		row.appendChild(h3); row.appendChild(badge);
		head.appendChild(row);
		hero.appendChild(head);
		pmContent.appendChild(hero);

		var body = el("div", "pm-body");
		body.appendChild(el("p", "pm-lead", d.overview || L(p.description)));

		var facts = el("div", "pm-facts");
		if (d.role) {
			var f1 = el("div", "pm-fact");
			f1.appendChild(el("span", "pm-fact__lbl", t("modal_role")));
			f1.appendChild(el("b", "pm-fact__val", d.role));
			facts.appendChild(f1);
		}
		var f2 = el("div", "pm-fact");
		f2.appendChild(el("span", "pm-fact__lbl", t("modal_status")));
		f2.appendChild(el("b", "pm-fact__val", prog ? t("progress") : t("done")));
		facts.appendChild(f2);
		body.appendChild(facts);

		if (d.features && d.features.length) {
			var sf = pmSection(t("modal_features"));
			var ul = el("ul", "pm-list");
			d.features.forEach(function (f) { ul.appendChild(el("li", "", f)); });
			sf.appendChild(ul); body.appendChild(sf);
		}
		if (d.outcome) {
			var so = pmSection(t("modal_outcome"));
			so.appendChild(el("p", "pm-text", d.outcome));
			body.appendChild(so);
		}
		if (p.tech && p.tech.length) {
			var st = pmSection(t("modal_tech"));
			var chips = el("div", "showcase__tech");
			p.tech.forEach(function (x) { chips.appendChild(el("span", "chip", x)); });
			st.appendChild(chips); body.appendChild(st);
		}

		var links = el("div", "pm-links");
		if (liveUrl) {
			var a = link(p.links.live, t("live"), "showcase__link showcase__link--live");
			if (a) links.appendChild(a);
		}
		var repo = p.links && link(p.links.repo, t("repo"), "showcase__link");
		if (repo) links.appendChild(repo);
		if (links.children.length) body.appendChild(links);
		pmContent.appendChild(body);
	}
	function openProjectModal(idx) {
		var p = C.projects[idx];
		if (!p || !pmEl) return;
		pmLastFocus = document.activeElement;
		var imgSrc = safeUrl(p.image, "image");
		var liveUrl = p.links && safeUrl(p.links.live, "link");
		renderProjectModal(p, idx, imgSrc, liveUrl);
		if (pmClose) pmClose.setAttribute("aria-label", t("modal_close"));
		pmContent.scrollTop = 0;
		clearTimeout(pmTimer);
		pmEl.hidden = false;
		document.body.classList.add("modal-open");
		setTimeout(function () {
			pmEl.classList.add("is-open");
			if (pmClose) pmClose.focus();
		}, 20);
	}
	if ($("projectsGrid")) {
		$("projectsGrid").addEventListener("click", function (e) {
			var b = e.target.closest ? e.target.closest("[data-project-idx]") : null;
			if (b) openProjectModal(parseInt(b.dataset.projectIdx, 10));
		});
	}
	if (pmEl) {
		pmEl.addEventListener("click", function (e) {
			if (e.target.closest && e.target.closest("[data-project-close]")) closeProjectModal();
		});
		document.addEventListener("keydown", function (e) {
			if (pmEl.hidden) return;
			if (e.key === "Escape") { e.preventDefault(); closeProjectModal(); return; }
			if (e.key === "Tab") {
				var f = pmEl.querySelectorAll('a[href], button:not([disabled])');
				if (!f.length) return;
				var first = f[0], last = f[f.length - 1];
				if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
				else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
			}
		});
	}

	/* ---------- روابط التواصل ---------- */
	var ICONS = {
		whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>',
		email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
		github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.5c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/></svg>',
		linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>'
	};
	function shown(key, url) {
		if (key === "whatsapp") { var d = url.replace(/\D/g, ""); return d ? "+" + d : url; }
		if (key === "email") return url.replace(/^mailto:/i, "").split("?")[0];
		return url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
	}
	function copyText(value, cb) {
		function fallback() {
			var ta = el("textarea"); ta.value = value; ta.setAttribute("readonly", "");
			ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
			document.body.appendChild(ta); ta.select();
			try { document.execCommand("copy"); if (cb) cb(true); } catch (e) {}
			ta.remove();
		}
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(value).then(function () { if (cb) cb(true); }).catch(fallback);
		} else fallback();
	}
	function copyEmail(value, btn) {
		copyText(value, function () {
			btn.textContent = t("copied");
			setTimeout(function () { btn.textContent = t("copy"); }, 1600);
		});
	}
	function renderContactLinks() {
		var box = $("contactLinks"); box.textContent = "";
		["whatsapp", "email", "github", "linkedin"].forEach(function (k) {
			var url = safeUrl(C.links[k], k === "email" ? "mailto" : "link"); if (!url) return;
			var a = el("a", "contact-link"); a.href = url;
			if (k !== "email") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
			var ic = el("span", "contact-link__icon"); ic.innerHTML = ICONS[k];
			var tx = el("span"); tx.appendChild(el("span", "contact-link__label", k === "github" ? "GitHub" : k === "linkedin" ? "LinkedIn" : t(k)));
			tx.appendChild(el("span", "contact-link__value", shown(k, url)));
			a.appendChild(ic); a.appendChild(tx);
			if (k === "email") {
				var row = el("div", "contact-row"), btn = el("button", "copy-btn", t("copy"));
				btn.type = "button";
				btn.addEventListener("click", function () { copyEmail(shown("email", url), btn); });
				row.appendChild(a); row.appendChild(btn); box.appendChild(row);
			} else box.appendChild(a);
		});
		box.hidden = !box.children.length;
	}

	/* ---------- SEO ---------- */
	function meta(sel, attr, val) { var n = document.querySelector(sel); if (n && val) n.setAttribute(attr, val); }
	function renderSEO() {
		var title = L(C.site.title), desc = L(C.site.description) || L(C.profile.bio);
		var dom = safeUrl(C.site.domain, "link").replace(/\/$/, "");
		var photo = safeUrl(C.profile.photo, "image");
		var ogImage = dom ? dom + "/images/og-cover.jpg" : "images/og-cover.jpg";
		function abs(u) {
			u = safeUrl(u, "image") || safeUrl(u, "link");
			if (!u) return "";
			if (/^https?:\/\//i.test(u)) return u;
			return dom ? dom + "/" + u.replace(/^\/+/, "") : u;
		}
		document.title = title;
		meta('meta[name="description"]', "content", desc);
		meta('meta[property="og:title"]', "content", title);
		meta('meta[property="og:description"]', "content", desc);
		meta('meta[name="twitter:title"]', "content", title);
		meta('meta[name="twitter:description"]', "content", desc);
		meta('meta[property="og:locale"]', "content", lang === "ar" ? "ar_EG" : "en_US");
		meta('meta[property="og:locale:alternate"]', "content", lang === "ar" ? "en_US" : "ar_EG");
		if (dom) {
			meta('link[rel="canonical"]', "href", dom + "/");
			meta('meta[property="og:url"]', "content", dom + "/");
		}
		meta('meta[property="og:image"]', "content", ogImage);
		meta('meta[property="og:image:secure_url"]', "content", ogImage);
		meta('meta[name="twitter:image"]', "content", ogImage);

		var same = [C.links.github, C.links.linkedin].filter(Boolean);
		var personId = dom + "/#person", siteId = dom + "/#website";
		var graph = [
			{
				"@type": "Person", "@id": personId,
				name: L(C.profile.name), alternateName: "Hazem Mostafa",
				jobTitle: L(C.profile.title), description: L(C.profile.bio),
				url: dom ? dom + "/" : undefined,
				image: photo ? abs(photo) : undefined,
				sameAs: same,
				knowsAbout: (C.skills || []).map(function (s) { return s.name; })
			},
			{
				"@type": "WebSite", "@id": siteId,
				url: dom ? dom + "/" : undefined,
				name: title, description: desc,
				inLanguage: ["ar", "en"],
				publisher: { "@id": personId }
			},
			{
				"@type": "ProfilePage", "@id": (dom || "") + "/#page",
				url: dom ? dom + "/" : undefined,
				name: title, description: desc,
				isPartOf: { "@id": siteId },
				mainEntity: { "@id": personId },
				primaryImageOfPage: { "@type": "ImageObject", url: ogImage, width: 1200, height: 630 },
				inLanguage: lang
			}
		];
		if (C.projects && C.projects.length) {
			graph.push({
				"@type": "ItemList", "@id": (dom || "") + "/#projects",
				name: lang === "ar" ? "المشاريع والأعمال" : "Projects & Work",
				numberOfItems: C.projects.length,
				itemListElement: C.projects.map(function (p, i) {
					var live = p.links && safeUrl(p.links.live, "link");
					var img = p.image && abs(p.image);
					return {
						"@type": "ListItem", position: i + 1,
						item: {
							"@type": "CreativeWork",
							name: L(p.title), description: L(p.description),
							url: live || undefined, image: img || undefined,
							keywords: (p.tech || []).join(", ") || undefined,
							creator: { "@id": personId }
						}
					};
				})
			});
		}
		$("jsonld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
	}

	/* ---------- تطبيق اللغة والوضع ---------- */
	function applyLang() {
		closeProjectModal();
		root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
		$("langBtn").textContent = lang === "ar" ? "EN" : "AR";
		$("langBtn").setAttribute("aria-label", lang === "ar" ? "Switch to English (EN)" : "التبديل إلى العربية (AR)");
		document.querySelector(".brand").setAttribute("aria-label", L(C.profile.name) + " — " + t("nav_home"));
		document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
		document.querySelectorAll("[data-i18n-ph]").forEach(function (n) { n.setAttribute("placeholder", t(n.getAttribute("data-i18n-ph"))); });
		document.querySelectorAll("[data-bind]").forEach(function (n) { n.textContent = L(C.profile[n.getAttribute("data-bind")]); });
		timers = [];
		renderStatus(); renderPhoto(); renderSkills(); renderProjects(); renderContactLinks(); renderSEO(); tick(); setupHeadings(); setupReveal(); renderFab();
		if (palReady) renderPalette();
	}
	function applyTheme() {
		root.setAttribute("data-theme", theme);
		var tc = document.querySelector('meta[name="theme-color"]');
		if (tc) tc.setAttribute("content", theme === "dark" ? "#423C3C" : "#F4F1EC");
	}

	$("langBtn").addEventListener("click", function () {
		lang = lang === "ar" ? "en" : "ar";
		try { localStorage.setItem("lang", lang); } catch (e) {}
		applyLang();
	});
	$("themeBtn").addEventListener("click", function () {
		theme = theme === "dark" ? "light" : "dark";
		try { localStorage.setItem("theme2", theme); } catch (e) {}
		applyTheme();
	});

	/* ---------- قائمة الموبايل ---------- */
	var menuBtn = $("menuBtn"), nav = $("nav");
	function setMenu(open) {
		nav.classList.toggle("is-open", open);
		menuBtn.classList.toggle("is-active", open);
		menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
	}
	menuBtn.addEventListener("click", function (e) { e.stopPropagation(); setMenu(!nav.classList.contains("is-open")); });
	nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
	document.addEventListener("click", function (e) { if (!nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false); });
	document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
	window.addEventListener("resize", function () { if (window.innerWidth > 760) setMenu(false); });

	/* ---------- تقسيم عناوين الأقسام لكلمات ---------- */
	function setupHeadings() {
		if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		document.querySelectorAll(".section__head h2").forEach(function (h) {
			var text = h.textContent.trim();
			if (!text || h.querySelector(".word")) return;
			h.textContent = "";
			text.split(/\s+/).forEach(function (w, i) {
				var s = el("span", "word");
				s.textContent = w;
				s.style.setProperty("--i", i);
				h.appendChild(s);
				if (i < text.split(/\s+/).length - 1) h.appendChild(document.createTextNode(" "));
			});
		});
	}

	/* ---------- حركات الظهور عند النزول ---------- */
	var io = null;
	function setupReveal() {
		if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		if (!io) {
			io = new IntersectionObserver(function (entries) {
				entries.forEach(function (en) {
					if (!en.isIntersecting) return;
					var n = en.target; io.unobserve(n);
					n.classList.add("is-visible", "is-done");
					setTimeout(function () { n.classList.remove("reveal", "is-visible"); n.style.removeProperty("--d"); }, 1600);
				});
			}, { threshold: 0.12 });
		}
		document.querySelectorAll(".contact-link, .empty").forEach(function (n) {
			if (n.dataset.seen) return;
			/* كروت المشاريع والمهارات عندها Scroll Timeline native، مش محتاجة reveal من JS */
			if ((n.classList.contains("project-card") || n.classList.contains("skill-card")) && window.CSS && CSS.supports && CSS.supports("animation-timeline: view()")) return;
			n.dataset.seen = "1";
			var i = Array.prototype.indexOf.call(n.parentNode.children, n);
			n.style.setProperty("--d", Math.min(i * 0.08, 0.4) + "s");
			n.classList.add("reveal");
			io.observe(n);
		});
	}
	/* ---------- زرار واتساب العائم (بيظهر بس لو حطيت رقم في اللوحة) ---------- */
	var fab = null;
	function renderFab() {
		var url = safeUrl(C.links.whatsapp, "link");
		if (!url) { if (fab) { fab.remove(); fab = null; } return; }
		if (!fab) {
			fab = el("a", "wa-fab");
			fab.target = "_blank"; fab.rel = "noopener noreferrer";
			fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z"/><g transform="translate(7.2 6.7) scale(.4)"><path stroke-width="3.6" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></g></svg>';
			document.body.appendChild(fab);
		}
		fab.href = url;
		fab.setAttribute("aria-label", t("whatsapp"));
	}

	/* ---------- تلوين رابط القسم الحالي في القائمة ---------- */
	function setupSpy() {
		if (!("IntersectionObserver" in window)) return;
		var links = {};
		nav.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
		var spy = new IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				if (!en.isIntersecting) return;
				Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
				var a = links[en.target.id];
				if (a) a.setAttribute("aria-current", "true");
			});
		}, { rootMargin: "-45% 0px -50% 0px" });
		Object.keys(links).forEach(function (id) { var s = $(id); if (s) spy.observe(s); });
	}
	/* ---------- ظل الشريط العلوي عند النزول ---------- */
	function setupHeaderShadow() {
		var h = document.querySelector(".header"), busy = false;
		if (!h) return;
		function upd() {
			h.classList.toggle("is-scrolled", window.scrollY > 8);
			var max = document.documentElement.scrollHeight - window.innerHeight;
			var p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
			h.style.setProperty("--sp", p.toFixed(4));
			busy = false;
		}
		window.addEventListener("scroll", function () { if (!busy) { busy = true; requestAnimationFrame(upd); } }, { passive: true });
		window.addEventListener("resize", upd, { passive: true });
		upd();
	}

	/* ---------- نور الكروت + ميل المشاريع 3D (للماوس بس) ---------- */
	function setupPointerFx() {
		if (!window.matchMedia("(hover: hover)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		var raf = 0, ev = null;
		document.addEventListener("pointermove", function (e) {
			ev = e;
			if (raf) return;
			raf = requestAnimationFrame(function () {
				raf = 0;
				if (!ev.target || !ev.target.closest) return;
				var card = ev.target.closest(".skill-card, .project-card, .contact-link, .skill-panel, .highlight, .pillar, .service");
				if (!card) return;
				var r = card.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
				card.style.setProperty("--mx", x + "px");
				card.style.setProperty("--my", y + "px");
				if (card.classList.contains("project-card") || card.classList.contains("skill-card") || card.classList.contains("skill-panel") || card.classList.contains("highlight") || card.classList.contains("pillar")) {
					var amp = (card.classList.contains("skill-card") || card.classList.contains("skill-panel")) ? 7 : card.classList.contains("pillar") ? 4 : 5;
					card.style.setProperty("--rx", ((0.5 - y / r.height) * amp).toFixed(2) + "deg");
					card.style.setProperty("--ry", ((x / r.width - 0.5) * amp).toFixed(2) + "deg");
				}
			});
		}, { passive: true });
		document.addEventListener("pointerout", function (e) {
			var c = e.target && e.target.closest ? e.target.closest(".project-card, .skill-card, .skill-panel, .highlight, .pillar") : null;
			if (c && !c.contains(e.relatedTarget)) {
				c.style.removeProperty("--rx");
				c.style.removeProperty("--ry");
			}
		});
	}

	/* ---------- حركة تبديل الوضع ---------- */
	$("themeBtn").addEventListener("click", function () {
		var b = this;
		root.classList.add("theme-fade");
		b.classList.remove("spin"); void b.offsetWidth; b.classList.add("spin");
		setTimeout(function () { root.classList.remove("theme-fade"); b.classList.remove("spin"); }, 450);
	});
	/* ---------- لو اللوجو مش اتحمّل: جرّب النسخة التانية، وإلا اخفيه ---------- */
	function iconFallback(img) {
		img.onerror = function () {
			img.onerror = null;
			var s = img.src, alt = s.indexOf("-original.svg") > -1 ? s.replace("-original.svg", "-plain.svg")
						  : s.indexOf("-plain.svg") > -1 ? s.replace("-plain.svg", "-original.svg") : "";
			if (alt) { img.onerror = function () { img.style.visibility = "hidden"; }; img.src = alt; }
			else img.style.visibility = "hidden";
		};
	}

	/* ---------- شريط المهارات المتحرك ---------- */
	function setupMarquee() {
		var hero = document.querySelector(".hero");
		if (!hero || document.querySelector(".marquee") || !C.skills.length) return;
		var wrap = el("div", "marquee"), track = el("div", "marquee__track");
		wrap.setAttribute("aria-hidden", "true");
		for (var r = 0; r < 2; r++) { // نسختين بس كافيين لحركة translateX(-50%) بدون تكرار زايد
			C.skills.forEach(function (s) {
				var it = el("span", "marquee__item");
				var icon = safeUrl(s.icon, "image");
				if (icon) {
					var im = el("img", s.darkInvert ? "invert-dark" : "");
					iconFallback(im);
					im.src = icon; im.alt = ""; im.loading = "lazy"; im.width = 26; im.height = 26;
					it.appendChild(im);
				}
				it.appendChild(document.createTextNode(s.name));
				track.appendChild(it);
			});
		}
		wrap.appendChild(track);
		hero.insertAdjacentElement("afterend", wrap);
	}

	/* ---------- لوحة الأوامر (Ctrl + K) ---------- */
	var PAL = [
		{ id: "hire", icon: "⚡", cmd: "sudo hire-me", sub: { ar: "تواصل معي عبر واتساب", en: "Message me on WhatsApp" }, keys: "hire whatsapp contact تواصل واتساب" },
		{ id: "services", icon: "◆", cmd: "open services", sub: { ar: "الخدمات — حلول متكاملة بمعايير الشركات", en: "Services — end-to-end solutions" }, keys: "services solutions offerings حلول خدمات" },
		{ id: "projects", icon: "▤", cmd: "open projects", sub: { ar: "استعرض المشاريع", en: "Browse projects" }, keys: "projects work open مشاريع أعمال" },
		{ id: "depth", icon: "◫", cmd: "open depth", sub: { ar: "العمق — طبقات 3D بتطلع من الشاشة", en: "Depth — 3D layers that pop out of the screen" }, keys: "depth 3d layers عمق طبقات" },
		{ id: "skills", icon: "{ }", cmd: "cat skills.json", sub: { ar: "المهارات والتقنيات", en: "Skills & technologies" }, keys: "skills cat json مهارات تقنيات" },
		{ id: "process", icon: "◈", cmd: "open process", sub: { ar: "طريقة الشغل — حسب نطاق المشروع", en: "How I work — idea to launch" }, keys: "process steps how work طريقة خطوات" },
		{ id: "idea", icon: "✦", cmd: "open mindset", sub: { ar: "المبدأ — ليه التقنية تتحس سحر", en: "The mindset — why it should feel effortless" }, keys: "mindset idea about manifesto مبدأ فلسفة" },
		{ id: "lab", icon: "✦", cmd: "open playground", sub: { ar: "المختبر — جرّب التصميم لايف + مدار 3D", en: "The Lab — live playground & 3D orbit" }, keys: "lab playground css live مختبر تجربة" },
		{ id: "neon", icon: "◆", cmd: "toggle gold neon", sub: { ar: "وضع Gold Neon — مفاجأة المبرمجين", en: "Gold Neon mode — a developer surprise" }, keys: "gold neon easter egg secret ذهبي نيون سر" },
		{ id: "contact", icon: "✉", cmd: "open contact", sub: { ar: "روابط التواصل", en: "Contact links" }, keys: "contact links تواصل روابط" },
		{ id: "email", icon: "@", cmd: "copy email", sub: { ar: "انسخ البريد الإلكتروني", en: "Copy my email address" }, keys: "email copy mail نسخ بريد" },
		{ id: "theme", icon: "◐", cmd: "toggle theme", sub: { ar: "الوضع الليلي / الفاتح", en: "Dark / light mode" }, keys: "theme dark light وضع ليلي فاتح" }
	];
	var palReady = false, palFiltered = [], palIdx = 0, palLastFocus = null;
	function toast(msg) {
		var n = document.querySelector(".toast");
		if (!n) { n = el("div", "toast"); n.setAttribute("role", "status"); n.setAttribute("aria-live", "polite"); document.body.appendChild(n); }
		n.textContent = msg; n.classList.add("is-on");
		clearTimeout(n._t); n._t = setTimeout(function () { n.classList.remove("is-on"); }, 1800);
	}
	function scrollToSection(id) {
		var n = $(id); if (!n) return;
		n.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
	}
	function runAction(id) {
		if (id === "hire") {
			var wa = safeUrl(C.links.whatsapp, "link");
			if (wa) window.open(wa, "_blank", "noopener,noreferrer");
			else scrollToSection("contact");
		} else if (id === "projects") scrollToSection("projects");
		else if (id === "services") scrollToSection("services");
		else if (id === "depth") scrollToSection("depth");
		else if (id === "skills") scrollToSection("skills");
		else if (id === "process") scrollToSection("process");
		else if (id === "idea") scrollToSection("idea");
		else if (id === "contact") scrollToSection("contact");
		else if (id === "lab") scrollToSection("lab");
		else if (id === "neon") { if (window.__hmToggleNeon) window.__hmToggleNeon(); }
		else if (id === "email") {
			var mail = safeUrl(C.links.email, "mailto").replace(/^mailto:/i, "").split("?")[0];
			if (mail) copyText(mail, function () { toast(t("copied")); });
		} else if (id === "theme") $("themeBtn").click();
	}
	function filteredPal() {
		var q = ($("cmdkInput").value || "").trim().toLowerCase();
		if (!q) return PAL.slice();
		var words = q.split(/\s+/);
		return PAL.filter(function (it) {
			var hay = (it.cmd + " " + it.sub.ar + " " + it.sub.en + " " + it.keys).toLowerCase();
			return words.every(function (w) { return hay.indexOf(w) > -1; });
		});
	}
	function renderPalette() {
		var list = $("cmdkList"); if (!list) return;
		palFiltered = filteredPal();
		if (palIdx >= palFiltered.length) palIdx = Math.max(0, palFiltered.length - 1);
		list.textContent = "";
		if (!palFiltered.length) { list.appendChild(el("div", "cmdk__empty", t("cmd_empty"))); return; }
		palFiltered.forEach(function (it, i) {
			var on = i === palIdx;
			var b = el("button", "cmdk__item" + (on ? " is-sel" : ""));
			b.type = "button"; b.setAttribute("role", "option"); b.dataset.idx = i;
			b.setAttribute("aria-selected", on ? "true" : "false");
			b.appendChild(el("span", "cmdk__ico", it.icon));
			var tx = el("span"), ttl = el("span", "cmdk__txt", it.cmd);
			ttl.dir = "ltr";
			tx.appendChild(ttl); tx.appendChild(el("span", "cmdk__sub", L(it.sub)));
			b.appendChild(tx); b.appendChild(el("span", "cmdk__enter", "↵"));
			list.appendChild(b);
		});
	}
	function palSelect(i, scroll) {
		if (!palFiltered.length) return;
		palIdx = (i + palFiltered.length) % palFiltered.length;
		var items = $("cmdkList").querySelectorAll(".cmdk__item");
		items.forEach(function (n, k) {
			var on = k === palIdx;
			n.classList.toggle("is-sel", on); n.setAttribute("aria-selected", on ? "true" : "false");
		});
		if (scroll && items[palIdx]) items[palIdx].scrollIntoView({ block: "nearest" });
	}
	function openPalette() {
		var box = $("cmdk"); if (!palReady || !box || !box.hidden) return;
		palLastFocus = document.activeElement;
		box.hidden = false;
		var inp = $("cmdkInput"); inp.value = ""; palIdx = 0; renderPalette();
		setTimeout(function () { inp.focus(); }, 20);
	}
	function closePalette() {
		var box = $("cmdk"); if (!box || box.hidden) return;
		box.hidden = true;
		if (palLastFocus && palLastFocus.focus) {
			try { palLastFocus.focus({ preventScroll: true }); } catch (e) { palLastFocus.focus(); }
		}
		palLastFocus = null;
	}
	function pickPalette(i) {
		var pick = palFiltered[i]; if (!pick) return;
		closePalette(); runAction(pick.id);
	}
	function setupPalette() {
		var box = $("cmdk"), inp = $("cmdkInput"), list = $("cmdkList"), btn = $("cmdBtn");
		if (!box || !inp || !list) return;
		palReady = true;
		renderPalette();
		if (btn) btn.addEventListener("click", openPalette);
		inp.addEventListener("input", function () { palIdx = 0; renderPalette(); });
		list.addEventListener("click", function (e) {
			var it = e.target.closest ? e.target.closest(".cmdk__item") : null;
			if (it) pickPalette(parseInt(it.dataset.idx, 10));
		});
		box.addEventListener("click", function (e) {
			if (e.target.closest && e.target.closest("[data-cmdk-close]")) closePalette();
		});
		document.querySelectorAll("[data-cmdk-open]").forEach(function (n) { n.addEventListener("click", openPalette); });
		document.addEventListener("keydown", function (e) {
			if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
				e.preventDefault();
				if (box.hidden) openPalette(); else closePalette();
				return;
			}
			if (box.hidden) return;
			if (e.key === "Escape") { e.preventDefault(); closePalette(); }
			else if (e.key === "ArrowDown") { e.preventDefault(); palSelect(palIdx + 1, true); }
			else if (e.key === "ArrowUp") { e.preventDefault(); palSelect(palIdx - 1, true); }
			else if (e.key === "Enter" && document.activeElement === inp) { e.preventDefault(); pickPalette(palIdx); }
			else if (e.key === "Tab") { e.preventDefault(); inp.focus(); }
		}, true);
	}

	/* ---------- تشغيل ---------- */
	$("year").textContent = new Date().getFullYear();
	applyTheme(); setupPalette(); applyLang(); setupSpy(); setupHeaderShadow(); setupPointerFx(); setupMarquee();
	setInterval(tick, 1000);
})();
