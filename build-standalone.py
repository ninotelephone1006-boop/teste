#!/usr/bin/env python3
"""Génère blackveil-autonome.html : toute l'application en un seul fichier."""
import base64, hashlib, pathlib, re
root = pathlib.Path(__file__).parent
read = lambda p: (root / p).read_text(encoding='utf-8')
html = read('index.html')
js = 'window.BV_STANDALONE=true;\n' + '\n'.join(read(p) for p in re.findall(r'<script src="([^"]+)"></script>', html))
css = read('css/app.css')
sha = lambda s: "'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'"
assert '</script' not in js.lower()
html = re.sub(r'<script src="[^"]+"></script>\n', '', html)
html = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n', '', html)
html = html.replace("script-src 'self'", 'script-src ' + sha('\n' + js + '\n')).replace("style-src 'self'", 'style-src ' + sha('\n' + css + '\n'))
html = html.replace('<link rel="stylesheet" href="css/app.css">', '<style>\n' + css + '\n</style>')
# Les fonctions classiques partagent la constante BV ; la concaténation conserve l'ordre de chargement.
html = html.replace('</body>', '<script>\n' + js + '\n</script>\n</body>')
(root / 'blackveil-autonome.html').write_text(html, encoding='utf-8', newline='\n')
print('blackveil-autonome.html généré')
