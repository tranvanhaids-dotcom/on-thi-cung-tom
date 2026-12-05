"""Dựng hai bản phát hành của app từ src/page.html.

    python bundle.py

src/page.html là phần thân trang: không có doctype, <html>, <head>, <body>.
Dạng này để dán thẳng lên Claude Artifact, vì Artifact tự bọc khung cho mình.
Web tĩnh như GitHub Pages thì phục vụ file thô, thiếu thẻ viewport là điện thoại
dựng trang ở bề ngang 980px rồi thu nhỏ cả trang lại, chữ bé tí. Nên hai bản
dưới đây đều phải tự mang khung HTML đầy đủ:

    index.html            nạp app.js, data/*.js rời — đây là trang GitHub Pages
    on-thi-cung-tom.html  nhúng hết vào một file, chạy cả khi không có mạng

Sửa nội dung câu hỏi thì sửa data/<môn>.js, sửa giao diện thì sửa src/page.html,
xong chạy lại lệnh trên rồi git push. KHÔNG sửa tay index.html: nó bị ghi đè.
"""
import base64, io, os, re, sys

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src", "page.html")

HEAD = (
    '<!doctype html>\n<html lang="vi">\n<head>\n'
    '<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    '<meta name="description" content="Ôn thi cuối học kì I lớp 6 - 6 môn, có đáp án giải thích, đọc thành tiếng và trò chơi ôn tập.">\n'
    '<meta name="theme-color" content="#4A37D1">\n'
    '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);'
    'padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui}'
    'img{max-width:100%}[hidden]{display:none!important}</style>\n'
)


def read(rel):
    with open(os.path.join(ROOT, rel), "r", encoding="utf-8") as f:
        return f.read()


def wrap(body_html):
    out = body_html.replace("</style>\n\n<header", "</style>\n</head>\n<body>\n\n<header", 1)
    if "</head>" not in out:
        raise SystemExit("Khong chen duoc </head>: cau truc src/page.html da doi")
    return HEAD + out + "\n</body>\n</html>\n"


def write(name, text):
    path = os.path.join(ROOT, name)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    return path


with open(SRC, encoding="utf-8") as f:
    src = f.read()
if src.lstrip().lower().startswith("<!doctype"):
    raise SystemExit("src/page.html khong duoc co doctype — day la ban than trang")

srcs = re.findall(r'<script src="([^"]+)"></script>', src)
if not srcs:
    raise SystemExit("Khong thay the <script src> nao trong src/page.html")

# Bản 1: giữ script rời, chỉ thêm khung HTML
p1 = write("index.html", wrap(src))

# Bản 2: nhúng toàn bộ script và ảnh vào một file
with open(os.path.join(ROOT, "assets", "khtn-hinh1.png"), "rb") as f:
    img_uri = "data:image/png;base64," + base64.b64encode(f.read()).decode("ascii")

parts = []
for s in srcs:
    code = read(s.replace("/", os.sep))
    if s.endswith("khtn.js"):
        before = code
        code = code.replace('img:"assets/khtn-hinh1.png"', 'img:"' + img_uri + '"')
        if code == before:
            raise SystemExit("Khong nhung duoc anh vao data/khtn.js: duong dan da doi")
    parts.append("/* ===== " + s + " ===== */\n" + code)

inlined = re.sub(
    r'(<script src="[^"]+"></script>\s*)+',
    lambda m: "<script>\n" + "\n\n".join(parts) + "\n</script>\n",
    src, count=1,
)
p2 = write("on-thi-cung-tom.html", wrap(inlined))

# Kiểm tra lại hai bản trước khi coi là xong
print("Da nhung", len(srcs), "script\n")
ok = True
for path in (p1, p2):
    with open(path, encoding="utf-8") as f:
        out = f.read()
    checks = {
        "doctype": out.lstrip().lower().startswith("<!doctype html>"),
        "charset": 'charset="utf-8"' in out,
        "viewport": 'name="viewport" content="width=device-width' in out,
        "dong the html": out.rstrip().endswith("</html>"),
    }
    if path == p2:
        checks["khong con script ngoai"] = not re.search(r'<script src="(?!https)', out)
        checks["anh da nhung"] = "data:image/png;base64," in out
    bad = [k for k, v in checks.items() if not v]
    ok = ok and not bad
    print(("OK  " if not bad else "LOI ") + os.path.basename(path),
          "|", round(os.path.getsize(path) / 1024), "KB",
          ("" if not bad else "| thieu: " + ", ".join(bad)))

sys.exit(0 if ok else 1)
