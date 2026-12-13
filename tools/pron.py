# Regenera pron.js (requiere espeak-ng). Uso: python3 tools/pron.py  (desde la raíz)
import subprocess, json
from concurrent.futures import ThreadPoolExecutor
words = subprocess.check_output(['node', 'tools/words.js'], text=True).split()
def ipa(w):
    out = subprocess.check_output(['espeak-ng', '-q', '-v', 'de', '--ipa', w], text=True)
    out = ' '.join(out.split())
    for a, b in (('ɾ', 'ʁ'), ('ɜ', 'ɐ'), ('ˌ', ''), ('_', ''), ('-', ''), ('‍', '')):
        out = out.replace(a, b)
    return out
with ThreadPoolExecutor(4) as ex:
    data = {w: v for w, v in zip(words, ex.map(ipa, words)) if v and '(' not in v}
open('pron.js', 'w').write('/* Pronunciación IPA generada con espeak-ng (tools/pron.py) */\nwindow.PRON_IPA=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(data))
