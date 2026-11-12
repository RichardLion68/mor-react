#!/usr/bin/env python3
"""Compare rendered passage HTML from the original SugarCube game and the React port.
Usage: python3 tools/dom-diff.py orig.html mine.html
Normalises whitespace, attribute order and the tooltip positions the original computes at hover time."""
import re, sys, difflib

def norm(s):
    s = re.sub(r'\s+', ' ', s)
    s = re.sub(r' style="top: -?\d+px; left: -?\d+px;"', '', s)
    s = s.replace(' onmouseenter="UpdateHoverTipTxt();"', '')
    def tag(m):
        attrs = sorted(re.findall(r'[\w-]+(?:="[^"]*")?', m.group(2)))
        attrs = [re.sub(r'^class="([^"]*)"', lambda c: 'class="' + ' '.join(sorted(c.group(1).split())) + '"', a) for a in attrs]
        return '<' + m.group(1) + ' ' + ' '.join(attrs) + '>'
    s = re.sub(r'<(\w+)((?:\s+[\w-]+(?:="[^"]*")?)+)>', tag, s)
    return re.sub(r'>\s*<', '>\n<', s).split('\n')

a, b = (norm(open(p).read()) for p in sys.argv[1:3])
d = list(difflib.unified_diff(a, b, lineterm='', n=0))
print(f'orig {len(a)} nodes, port {len(b)} nodes, {len([l for l in d if l[0] in "+-" and l[:3] not in ("+++", "---")])} differing lines')
for l in d[:80]:
    print(l[:300])
