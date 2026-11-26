"""Split a front-view vector (Rafael Fernandez's iPhone SVGs, CC BY-SA 4.0) into
  <out>-under.svg : body + black screen panel
  <out>-over.svg  : only the layer drawn above the screen (Dynamic Island)
  <out>-probe.svg : screen painted #ff0000 (used to measure the screen rectangle)
Usage: python3 split_front.py <src.svg> <screen-element-id> <island-layer-id> <out-prefix>"""
import re, sys
src, screen_id, island_id, out = sys.argv[1:5]
s = open(src).read()
s = re.sub(r'<metadata.*?</metadata>', '', s, flags=re.S)

def elem_span(text, elem_id):
    i = text.index(f'id="{elem_id}"'); a = text.rfind('<', 0, i)
    tag = re.match(r'<(\w+)', text[a:]).group(1)
    end_self = text.find('/>', i); end_open = text.find('>', i)
    if end_self != -1 and end_self < end_open + 1:
        return a, end_self + 2
    depth, j = 0, a
    for m in re.finditer(r'<(/?)(\w+)[^>]*?(/?)>', text[a:]):
        if m.group(2) != tag: continue
        if m.group(1): depth -= 1
        elif not m.group(3): depth += 1
        if depth == 0: return a, a + m.end()
    raise ValueError(elem_id)

a, b = elem_span(s, screen_id)
screen_el = s[a:b]
under = s[:a] + re.sub(r'fill:#[0-9a-fA-F]{3,6}', 'fill:#000000', screen_el, count=1) + s[b:]
probe = s[:a] + re.sub(r'fill:#[0-9a-fA-F]{3,6}', 'fill:#ff0000', screen_el, count=1) + s[b:]
# over = svg header + defs + island layer only
ia, ib = elem_span(s, island_id)
head_end = s.index('</defs>') + len('</defs>')
over = s[:head_end] + s[ia:ib] + '</svg>\n'
open(out + '-under.svg', 'w').write(under)
open(out + '-over.svg', 'w').write(over)
open(out + '-probe.svg', 'w').write(probe)
print('ok', out)
