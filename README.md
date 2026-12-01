# بورتفوليو حازم مصطفى

موقع ثابت (HTML/CSS/JS) مستضاف على Vercel + لوحة تحكم محلية مبنية بـ Flask.

## تشغيل الموقع محلياً
```bat
python -m http.server 8000
```
بعدين افتح `http://localhost:8000`.

## لوحة التحكم
```bat
admin\run.bat
```
- أول تشغيل هيطلب منك تعمل كلمة سر (12 حرف على الأقل) → بتتخزن في `admin/auth.json`.
- اللوحة شغالة على `http://localhost:5000` فقط، وفيها حماية Host/Origin + CSRF + قفل بعد 5 محاولات فاشلة.
- بعد التعديل اضغط 💾 حفظ، وبعدين 🚀 نشر على الموقع (بيعمل git push وVercel يحدّث تلقائياً).
- أو شغّل `admin\publish.bat` manual.

> `admin/auth.json` و`admin/.secret_key` و`admin/data.json` **مستبعدين من Git** عمداً.
> لو نقلت المشروع لجهاز جديد، اللوحة هتطلب كلمة سر جديدة وبيانات الموقع هترجع للافتراضية — احتفظ بنسخة من `data.json` لو احتجت.

## الملفات المهمة
| الملف | الوظيفة |
|---|---|
| `config.js` | بيانات الموقع (مُولَّد من اللوحة) |
| `app.js` | اللغة/الوضع/المشاريع/الفورم |
| `boot.js` | تهيئة الوضع واللغة قبل الرسم ( CSP-friendly ) |
| `style.css` / `extras.css` | التصميم والحركات |
| `vercel.json` | الـ redirects و security headers (CSP) |
| `404.html` | صفحة الخطأ المخصّصة |
| `admin/admin.py` | سيرفر اللوحة |
| `admin/panel.html` | واجهة اللوحة |

## الأمان
- CSP صارم في `vercel.json` و`admin.py`.
- كل روابط/صور `config.js` تمر على `safeUrl()` قبل الاستخدام (منع XSS).
- `/admin/*` و`config.backup.js` محوّلة للرئيسية على النشر، و`admin/` مستبعد في `.vercelignore`.
- ما ترفعش أي ملف من ملفات الأسرار above على Git أو GitHub.

## النشر
أي push على `main` بينزّل تلقائياً على Vercel.
