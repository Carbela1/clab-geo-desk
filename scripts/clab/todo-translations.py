#!/usr/bin/env python3
"""Write TODO_TRANSLATIONS.md: every English UI key with no Hebrew translation
in src/locales/he.json (those keys fall back to English at runtime)."""
import json, collections, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
def flat(d, p=''):
    for k, v in d.items():
        if isinstance(v, dict): yield from flat(v, p + k + '.')
        else: yield p + k, v
en = dict(flat(json.loads((root / 'src/locales/en.json').read_text())))
he = dict(flat(json.loads((root / 'src/locales/he.json').read_text())))
missing = [k for k, v in en.items() if k not in he and isinstance(v, str)]
bysec = collections.OrderedDict()
for k in missing: bysec.setdefault(k.split('.')[0], []).append(k)
out = ['# Translations still in English (Hebrew falls back to English)', '',
       'Hebrew (`src/locales/he.json`) covers the app shell, header, panel titles, common',
       'states, map controls, tabs, alerts and display settings. Every key listed here',
       'renders in English until it is added to `he.json`. Regenerate this file with',
       '`python3 scripts/clab/todo-translations.py`.', '',
       f'Translated: **{len(he)}** keys. Still English: **{len(missing)}** keys.', '',
       '| Section | Keys still in English |', '|---|---|']
out += [f'| `{s}` | {len(ks)} |' for s, ks in sorted(bysec.items(), key=lambda kv: -len(kv[1]))]
out += ['', '## Keys', '']
for s, ks in bysec.items():
    out.append(f'<details><summary><code>{s}</code> ({len(ks)})</summary>\n')
    out += [f'- `{k}`' for k in ks]
    out.append('\n</details>\n')
(root / 'TODO_TRANSLATIONS.md').write_text('\n'.join(out).rstrip('\n') + '\n')
print(f'translated={len(he)} missing={len(missing)}')
