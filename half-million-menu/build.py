"""يجمع المنيو في ملف HTML واحد: python3 build.py half-million-menu.html"""
import base64, pathlib, re, sys
root = pathlib.Path(__file__).parent
mime = {'jpg': 'image/jpeg', 'mp4': 'video/mp4', 'woff2': 'font/woff2'}
read = lambda n: (root / n).read_text(encoding='utf8')
html = read('index.html').replace('<link rel="stylesheet" href="style.css">', '<style>' + read('style.css') + '</style>')
for js in ('menu.js', 'app.js'):
    html = html.replace(f'<script src="{js}"></script>', '<script>' + read(js) + '</script>')
uri = lambda m: f'data:{mime[m[2]]};base64,' + base64.b64encode((root / m[0]).read_bytes()).decode()
html = re.sub(r'assets/([\w-]+)\.(jpg|mp4|woff2)', uri, html)
pathlib.Path(sys.argv[1]).write_text(html, encoding='utf8')
