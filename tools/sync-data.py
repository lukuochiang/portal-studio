"""Build data/bundle.js from the JSON files so file:// previews work too.

Run this after editing any file in data/:
    python3 tools/sync-data.py
"""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
parts = []
for name in ('artwork', 'creations', 'moments'):
    payload = json.loads((ROOT / 'data' / (name + '.json')).read_text(encoding='utf-8'))
    parts.append('  %s: %s' % (name, json.dumps(payload, ensure_ascii=False)))

out = 'window.LEO_DATA = {\n' + ',\n'.join(parts) + '\n};\n'
(ROOT / 'data' / 'bundle.js').write_text(out, encoding='utf-8')
print('data/bundle.js updated')
