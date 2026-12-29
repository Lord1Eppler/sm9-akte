import pathlib, json, os, re, subprocess, base64, shutil
# Die letzten Akten liegen nur verschlüsselt im Repo (src/geheim.enc).
# Zum Bearbeiten: `python3 geheim.py auf` (braucht schluessel.txt mit dem Code). build.py verschlüsselt danach neu.
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
ITER = 400000
def schluessel(code, salt):
    return PBKDF2HMAC(hashes.SHA256(), 32, salt, ITER).derive(re.sub('[^A-Z0-9]', '', code.upper()).encode())
def verschluesseln(text, code):
    salt, iv = os.urandom(16), os.urandom(12)
    b = lambda x: base64.b64encode(x).decode()
    return {'n': ITER, 's': b(salt), 'i': b(iv), 'c': b(AESGCM(schluessel(code, salt)).encrypt(iv, text.encode(), None))}
def entschluesseln(e, code):
    d = base64.b64decode
    return AESGCM(schluessel(code, d(e['s']))).decrypt(d(e['i']), d(e['c']), None).decode()
def geheim(src):
    klar, enc, key = src/'geheim.js', src/'geheim.enc', src.parent/'schluessel.txt'
    if klar.exists() and key.exists():
        daten = subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify(require(process.argv[1])))', str(klar.resolve())], capture_output=True, text=True, check=True).stdout
        paket = {'daten': json.loads(daten), 'quelle': klar.read_text()}
        alt = json.loads(entschluesseln(json.loads(enc.read_text()), key.read_text())) if enc.exists() else None
        if alt != paket: enc.write_text(json.dumps(verschluesseln(json.dumps(paket, ensure_ascii=False), key.read_text())))
    return enc.read_text()
src = pathlib.Path(__file__).parent / 'src'
# Web-App-Adresse des Google-Programms „Lernseiten“ (gemeinsam mit LEG). Zum Testen: SM9_API=http://localhost:8787
API = os.environ.get('SM9_API', 'https://script.google.com/macros/s/AKfycbwXgFzMAL31Oh3fuXOeD7X4KddDASlGTq9EcEtrV-FH93TTJzayR-d7EdF3JHysKRx8/exec')
out = pathlib.Path(__file__).parent / 'dist' / 'index.html'
out.parent.mkdir(exist_ok=True)
html = f"""<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Fallakte</title>
<style>
{(src/'style.css').read_text()}
</style>
</head>
<body>
<div id="app"></div>
<script>
{(src/'data.js').read_text()}
{(src/'levels.js').read_text()}
const GEHEIM = {geheim(src)};
const API_URL = '{API}';
{(src/'app.js').read_text()}
{(src/'schreiben.js').read_text()}
{(src/'konto.js').read_text()}
{(src/'fertig.js').read_text()}
boot();
</script>
</body>
</html>
"""
out.write_text(html)
print(out, len(html))

# ---------- „Neu im Ermittlungsteam“ für Kolleginnen (eigene Seite unter /team/) ----------
team = html.replace('<title>Fallakte</title>', '<title>Fallakte – Neu im Ermittlungsteam</title>').replace('<div id="app"></div>\n<script>\n', '<div id="app"></div>\n<script>\nwindow.TEAM_SEITE = true;\n').replace('\nboot();\n</script>', '\n' + (src/'team.js').read_text() + '\nteamBoot();\n</script>')
assert 'TEAM_SEITE = true' in team and 'teamBoot();' in team
(out.parent/'team').mkdir(exist_ok=True)
(out.parent/'team'/'index.html').write_text(team)
shutil.copytree(src/'team-bilder', out.parent/'team'/'bilder', dirs_exist_ok=True)

# ---------- Admin-Bereich (eigene Seite unter /admin/) ----------
L = lambda n: (src/n).read_text()
adm = f"""<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Fallakte – Admin</title>
<style>
{L('admin.css')}
</style>
</head>
<body>
<div id="app" hidden></div><div id="root"></div>
<script>
window.ADMIN = true;
{L('qr.js')}
</script>
<script>
{L('data.js')}
{L('levels.js')}
const GEHEIM = {geheim(src)};
const API_URL = '{API}';
{L('app.js')}
{L('schreiben.js')}
{L('konto.js')}
{L('fertig.js')}
{L('admin.js')}
</script>
</body>
</html>
"""
out2 = out.parent / 'admin' / 'index.html'
out2.parent.mkdir(exist_ok=True)
out2.write_text(adm)
print(out2, len(adm))
