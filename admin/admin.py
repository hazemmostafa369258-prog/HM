import json, os, shutil, subprocess, uuid
import secrets, hmac, time, getpass
import urllib.request, urllib.error, urllib.parse
from flask import Flask, request, jsonify, send_file, send_from_directory, session, abort
from PIL import Image, ImageOps
from werkzeug.security import generate_password_hash, check_password_hash

# حد أقصى لعدد البكسلات: حماية من صور "قنبلة فك الضغط"
Image.MAX_IMAGE_PIXELS = 20_000_000
MAX_PIXELS = 20_000_000

BASE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(BASE)
DATA = os.path.join(BASE, "data.json")
app = Flask(__name__)
_HERE = os.path.dirname(os.path.abspath(__file__))
_KEYF = os.path.join(_HERE, ".secret_key")
if not os.path.exists(_KEYF):
    with open(_KEYF, "w") as _f:
        _f.write(secrets.token_hex(32))
with open(_KEYF) as _f:
    app.secret_key = _f.read().strip()
_TOKF = os.path.join(_HERE, ".admin_token")
if not os.path.exists(_TOKF):
    with open(_TOKF, "w", encoding="utf-8") as _f:
        _f.write(secrets.token_urlsafe(32))
app.config.update(
    SESSION_COOKIE_NAME="admin_session",
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Strict",
    PERMANENT_SESSION_LIFETIME=3600,
)
_AUTH_FILE = os.path.join(_HERE, "auth.json")
_PORT = 5000
_HOSTS = {"localhost:%d" % _PORT, "127.0.0.1:%d" % _PORT}
_ORIGINS = {"http://localhost:%d" % _PORT, "http://127.0.0.1:%d" % _PORT}
_FAILS = {}  # per-IP: {ip: {"n": int, "until": float}}
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024


def _client_ip():
    return request.remote_addr or "unknown"


def _lock_left(ip):
    rec = _FAILS.get(ip)
    if rec and time.time() < rec["until"]:
        return int(rec["until"] - time.time()) + 1
    return 0


def S(name, slug, ar, en, inv=False):
    s = {"name": name, "icon": f"images/skills/{slug}.svg", "desc": {"ar": ar, "en": en}}
    if inv: s["darkInvert"] = True
    return s

DEFAULTS = {
    "site": {"domain": "", "defaultLang": "ar", "defaultTheme": "dark",
             "title": {"ar": "حازم مصطفى | مهندس برمجيات", "en": "Hazem Mostafa | Software Engineer"},
             "description": {"ar": "", "en": ""}},
    "profile": {"name": {"ar": "حازم مصطفى", "en": "Hazem Mostafa"},
                "title": {"ar": "مهندس برمجيات متكامل", "en": "Full-Stack Software Engineer"},
                "bio": {"ar": "", "en": ""}, "photo": ""},
    "links": {"whatsapp": "", "email": "", "github": "", "linkedin": ""},
    "status": {"state": "available", "availableAgainAt": "",
               "text": {"available": {"ar": "متاح للتطوير الآن", "en": "Available for development"},
                        "busy": {"ar": "غير متاح حالياً", "en": "Currently unavailable"}},
               "countdownLabel": {"ar": "هكون متاح بعد", "en": "Available again in"},
               "contactText": {"ar": "متاح للتواصل والاستفسارات", "en": "Open for contact & inquiries"}},
    "skills": [S("HTML", "html5", "هيكلة الصفحات", "Page structure"),
               S("JavaScript", "javascript", "برمجة الواجهات", "Interactive front-end"),
               S("TypeScript", "typescript", "أمان الأنواع", "Type safety"),
               S("Next.js", "nextjs", "تطبيقات ويب حديثة", "Modern web apps", True),
               S("Python", "python", "الخلفية والمنطق البرمجي", "Backend & core logic")],
    "projects": [],
    "countdownProjectLabel": {"ar": "ينتهي بعد", "en": "Finishes in"},
    "contactForm": {"provider": "vercel", "endpoint": "/api/contact"},
}

def load():
    if os.path.exists(DATA):
        with open(DATA, encoding="utf-8") as f:
            return json.load(f)
    return DEFAULTS

def write_config(d):
    path = os.path.join(SITE, "config.js")
    backup = os.path.join(SITE, "config.backup.js")
    if os.path.exists(path) and not os.path.exists(backup):
        shutil.copy(path, backup)
    with open(path, "w", encoding="utf-8") as f:
        f.write("/* ملف مُولَّد تلقائياً من لوحة التحكم (admin). عدّل من اللوحة مش من هنا. */\n")
        f.write("const CONFIG = " + json.dumps(d, ensure_ascii=False, indent=2) + ";\n")

@app.get("/")
def home():
    return send_file(os.path.join(BASE, "panel.html"))

@app.get("/images/<path:p>")
def images(p):
    return send_from_directory(os.path.join(SITE, "images"), p)

@app.get("/api/data")
def get_data():
    return jsonify(load())

@app.post("/api/save")
def save():
    d = request.get_json(silent=True)
    if not isinstance(d, dict) or not isinstance(d.get("skills"), list) or not isinstance(d.get("projects"), list):
        return jsonify(error="صيغة البيانات غير صحيحة"), 400
    with open(DATA, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=2)
    write_config(d)
    return jsonify(ok=True)

@app.post("/api/upload")
def upload():
    f = request.files.get("file")
    if not f:
        return jsonify(error="مفيش ملف"), 400
    kind = request.args.get("kind")
    sub = "projects" if kind == "project" else ""
    max_w = 900 if kind == "project" else 640
    try:
        im = Image.open(f.stream)
        if im.width * im.height > MAX_PIXELS:
            return jsonify(error="الصورة كبيرة جداً"), 400
        im = ImageOps.exif_transpose(im)
        im.load()
    except Exception:
        return jsonify(error="الملف مش صورة صالحة"), 400
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    folder = os.path.join(SITE, "images", sub)
    os.makedirs(folder, exist_ok=True)
    name = ("p-" if sub else "me-") + uuid.uuid4().hex[:8] + ".webp"
    im.save(os.path.join(folder, name), "WEBP", quality=78, method=6)
    return jsonify(path="images/" + (sub + "/" if sub else "") + name)

@app.post("/api/publish")
def publish():
    def run(*args):
        return subprocess.run(args, cwd=SITE, capture_output=True, text=True, timeout=90)
    try:
        run("git", "add", "config.js", "images")
        run("git", "commit", "-m", "update from admin panel")
        p = run("git", "push")
        if p.returncode != 0:
            return jsonify(error="فشل الرفع لـ GitHub: " + (p.stderr or "")[-200:]), 500
        return jsonify(ok=True)
    except Exception as e:
        return jsonify(error=str(e)), 500

@app.post("/api/upload-icon")
def upload_icon():
    f = request.files.get("file")
    if not f:
        return jsonify(error="مفيش ملف"), 400
    try:
        im = Image.open(f.stream)
        if im.width * im.height > MAX_PIXELS:
            return jsonify(error="الصورة كبيرة جداً"), 400
        im = ImageOps.exif_transpose(im)
        im.load()
    except Exception:
        return jsonify(error="الملف مش صورة صالحة"), 400
    im = im.convert("RGBA")
    folder = os.path.join(SITE, "images")
    os.makedirs(folder, exist_ok=True)
    icon = ImageOps.fit(im, (192, 192), Image.LANCZOS, centering=(0.5, 0.5))
    icon.save(os.path.join(folder, "favicon.png"), "PNG", optimize=True)
    apple = ImageOps.fit(im, (180, 180), Image.LANCZOS, centering=(0.5, 0.5))
    bg = Image.new("RGB", (180, 180), (66, 60, 60))
    bg.paste(apple, mask=apple.split()[3])
    bg.save(os.path.join(folder, "apple-touch-icon.png"), "PNG", optimize=True)
    return jsonify(ok=True, path="images/favicon.png")

@app.before_request
def _guard():
    if request.host not in _HOSTS:
        abort(403)
    unsafe = request.method not in ("GET", "HEAD")
    if unsafe and request.headers.get("Origin") not in _ORIGINS:
        abort(403)
    if request.path in ("/", "/api/login", "/api/me"):
        return None
    if not session.get("auth"):
        return jsonify(error="login"), 401
    if unsafe:
        tok = request.headers.get("X-CSRF-Token", "")
        if not hmac.compare_digest(tok.encode(), str(session.get("csrf", "")).encode()):
            abort(403)
    return None


@app.after_request
def _headers(r):
    r.headers["X-Content-Type-Options"] = "nosniff"
    r.headers["X-Frame-Options"] = "DENY"
    r.headers["Referrer-Policy"] = "no-referrer"
    r.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "script-src 'self' 'unsafe-inline'; "
        "style-src 'self' 'unsafe-inline'; "
        "img-src 'self' data: blob:; "
        "connect-src 'self'; form-action 'self'; base-uri 'self'; "
        "object-src 'none'; frame-ancestors 'none'"
    )
    return r


@app.get("/api/me")
def _me():
    if not session.get("auth"):
        return jsonify(error="login"), 401
    return jsonify(csrf=session.get("csrf", ""))


# ---------- الرسائل: جلبها من API على Vercel باستخدام توكن محلي ----------
_TOKEN_FILE = _TOKF


def _admin_token():
    try:
        with open(_TOKEN_FILE, encoding="utf-8") as f:
            return f.read().strip()
    except Exception:
        return ""


def _site_base():
    try:
        dom = (load().get("site", {}).get("domain") or "").strip()
        if dom.startswith("http"):
            return dom.rstrip("/")
    except Exception:
        pass
    return "https://hazemmostafa.vercel.app"


def _vercel_api(path, method="GET"):
    tok = _admin_token()
    if not tok:
        raise RuntimeError("مافيش توكن. انسخ محتوى admin/.admin_token إلى ADMIN_TOKEN على Vercel.")
    req = urllib.request.Request(
        _site_base() + path,
        method=method,
        headers={"Authorization": "Bearer " + tok}
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)


@app.get("/api/messages")
def get_messages():
    try:
        return jsonify(_vercel_api("/api/messages"))
    except urllib.error.HTTPError as e:
        return jsonify(error="فشل جلب الرسائل (%d). تأكد إن ADMIN_TOKEN مطابق على Vercel." % e.code), 502
    except Exception as e:
        return jsonify(error=str(e)), 502


@app.delete("/api/messages")
def delete_message():
    url = request.args.get("url", "")
    if not url:
        return jsonify(error="رابط الرسالة مفقود"), 400
    try:
        _vercel_api("/api/messages?url=" + urllib.parse.quote(url, safe=""), method="DELETE")
        return jsonify(ok=True)
    except Exception as e:
        return jsonify(error=str(e)), 502


@app.post("/api/login")
def _login():
    ip = _client_ip()
    left = _lock_left(ip)
    if left:
        return jsonify(error="محاولات كتير. استنى %d ثانية." % left), 429
    data = request.get_json(silent=True)
    pw = data.get("password", "") if isinstance(data, dict) else ""
    if not isinstance(pw, str) or not pw:
        pw = "\x00invalid"  # حتى ما يفرّقش الـ timing بين كلمة فاضية وغلط
    try:
        with open(_AUTH_FILE, encoding="utf-8") as f:
            h = json.load(f)["hash"]
    except Exception:
        return jsonify(error="كلمة السر مش متظبطة. شغّل run.bat من جديد."), 500
    if check_password_hash(h, pw):
        _FAILS.pop(ip, None)
        session.clear()
        session.permanent = True
        session["auth"] = True
        session["csrf"] = secrets.token_hex(16)
        return jsonify(csrf=session["csrf"])
    rec = _FAILS.setdefault(ip, {"n": 0, "until": 0.0})
    rec["n"] += 1
    if rec["n"] >= 5:
        rec["n"] = 0
        rec["until"] = time.time() + 300
    return jsonify(error="كلمة السر غلط"), 401


@app.post("/api/logout")
def _logout():
    session.clear()
    return jsonify(ok=True)


def ensure_password():
    if os.path.exists(_AUTH_FILE):
        return
    print("أول مرة: اعمل كلمة سر للوحة التحكم (12 حرف على الأقل).")
    while True:
        a = getpass.getpass("كلمة السر: ")
        b = getpass.getpass("أعد كتابتها: ")
        if len(a) < 12:
            print("قصيرة. لازم 12 حرف على الأقل.")
        elif a != b:
            print("مش متطابقتين.")
        else:
            break
    with open(_AUTH_FILE, "w", encoding="utf-8") as f:
        json.dump({"hash": generate_password_hash(a)}, f)
    print("تم حفظ كلمة السر.")


if __name__ == "__main__":
    ensure_password()
    app.run(host="127.0.0.1", port=5000, debug=False)
