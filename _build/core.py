#!/usr/bin/env python3
"""Copies the shared design system and the shared drawings into every page.

    python3 _build/core.py            # rewrite the synced blocks in each page
    python3 _build/core.py --check    # exit 1 if a page has drifted (check.py runs this too)

A page opts into a block by carrying its markers, and everything between them is replaced, so
never edit there: edit the source.

    /* @sync core */ ... /* @end core */          CSS from _build/core.css, or a script from _build/<name>.js
    <!-- @art perth --> ... <!-- @end -->          a drawing from _build/art/<name>.svg

A drawing exists once, in _build/art/, however many pages it appears on. The copy in a page is the same
picture without comments and line breaks, its numbers, colours and attributes in their shortest common
form; the source stays readable.
"""
import base64
import json
import os
import re
import sys

SOURCE = '_build/core.css'
ART = '_build/art/%s.svg'
JS = '_build/%s.js'
# Which blocks each page carries. The 404 has no top bar, so no chrome.
PAGES = {
    'index.html': ['core', 'chrome', 'scene', 'turn', 'layers'],
    'about/index.html': ['core', 'chrome', 'scene', 'about', 'turn', 'layers', 'journey'],
    'id/about/index.html': ['core', 'chrome', 'scene', 'about', 'turn', 'layers', 'journey'],
    '404.html': ['core', 'scene'],
}
# Blocks that are a script of their own instead of a part of core.css.
SCRIPTS = ['turn', 'layers', 'journey']
# The drawings each page carries, in the order they are painted.
DRAWINGS = {
    'index.html': ['sky', 'kit', 'kit-home', 'jakarta-peaks', 'jakarta-far', 'perth-far', 'istiqlal', 'monas', 'jakarta', 'perth', 'bundaran'],
    'about/index.html': ['sky', 'kit', 'traffic', 'people', 'pilbara', 'whoosh', 'bandung', 'al-jabbar', 'viaduct', 'viaduct-front', 'classroom', 'jakarta-peaks', 'scbd', 'kota-tua', 'istiqlal', 'cathedral', 'senayan', 'monas', 'jakarta-tall', 'jakarta', 'bundaran', 'busway', 'energy', 'perth-far', 'perth', 'kings-park', 'map', 'badges'],
    'id/about/index.html': ['sky', 'kit', 'traffic', 'people', 'pilbara', 'whoosh', 'bandung', 'al-jabbar', 'viaduct', 'viaduct-front', 'classroom', 'jakarta-peaks', 'scbd', 'kota-tua', 'istiqlal', 'cathedral', 'senayan', 'monas', 'jakarta-tall', 'jakarta', 'bundaran', 'busway', 'energy', 'perth-far', 'perth', 'kings-park', 'map', 'badges'],
    '404.html': ['sky', 'kit', 'traffic', 'station'],
}
# The plane, the buses and the trains are the site owner's own branded designs, drawn in index.html. Other pages borrow
# them from there as they are, by data-k: never redraw, restyle or replace one.
VEHICLES = {
    'about/index.html': ['tpTrain', '#crH', '#crM', 'tj', 'tpBus', 'sia'],
    'id/about/index.html': ['tpTrain', '#crH', '#crM', 'tj', 'tpBus', 'sia'],
    '404.html': ['tpTrain'],
}
# The incursion, the homepage's egg: one file of its own that index.html fetches on the first press of the button, so no
# visit pays for it unasked. Made from these: its script, with its styles, its drawings and its song written into it.
INCURSION = 'assets/incursion.js'
INCURSION_FROM = '_build/incursion/incursion.%s'
INCURSION_ART = 'heroes'
INCURSION_SONG = '_build/incursion/the-end-of-the-world.mid'
INDENT = '    '
BLOCK = r'/\* @sync %s \*/\n(.*?)/\* @end %s \*/'


def expand_dark(css):
    """One @dark { } becomes the system-setting rule and the reader's-pick rule."""
    def both(m):
        body = m.group(1).rstrip()
        inner = '\n'.join('  ' + l if l.strip() else l for l in body.split('\n'))
        return ('@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {%s\n  }\n}\n'
                ':root[data-theme="dark"] {%s\n}' % (inner, body))
    return re.sub(r'@dark \{(.*?)\n\}', both, css, flags=re.S)


ARGS = {'M': 2, 'L': 2, 'H': 1, 'V': 1, 'C': 6, 'S': 4, 'Q': 4, 'T': 2, 'A': 7, 'Z': 0}


def num(v):
    return re.sub(r'^(-?)0\.', r'\1.', ('%.1f' % v).rstrip('0').rstrip('.')).replace('-0', '0') or '0'


# Attributes always in this order: gzip then finds the same run of bytes in one shape after another. Any fixed order
# works; this one came out smallest.
ORDER = {a: i for i, a in enumerate((
    'patternUnits x2 href viewBox height y1 font-size d width offset x transform rx r y y2 x1 '
    'stroke-dasharray id stroke-linecap letter-spacing stroke-linejoin fill stroke-width stroke class '
    'text-anchor style opacity cy ry stop-color fill-opacity fill-rule cx data-k font-family font-weight').split())}


def colours(text):
    """#FFFFFF is #fff, in one spelling across the CSS and the drawings. Only where a value can stand, never an id."""
    text = re.sub(r'(?<=[:, ("])#[0-9A-Fa-f]{3,8}(?=[;, )}"]|$)', lambda m: m[0].lower(), text)
    return re.sub(r'(?<=[:, ("])#(\w)\1(\w)\2(\w)\3(?=[;, )}"]|$)', r'#\1\2\3', text)


def boxes(svg):
    """A plain <rect> as the path it is: the same pixels, with one name to spell instead of four. One with round corners, an
    id or a transform stays a rect, and so does one that a path's single decimal would move."""
    def box(m):
        at = dict(re.findall(r'\s([\w:-]+)="([^"]*)"', m[1]))
        side = [at.pop(k, '0') for k in ('x', 'y', 'width', 'height')]
        if set(at) & {'rx', 'ry', 'id', 'transform', 'style'} or not all(re.fullmatch(r'-?\d*\.?\d?', v) and v for v in side):
            return m[0]
        x, y, w, h = side
        return '<path d="M%s %s h%s v%s H%s z"%s/>' % (x, y, w, h, x, ''.join(' %s="%s"' % a for a in at.items()))
    return re.sub(r'<rect((?:\s+[\w:-]+="[^"]*")+)\s*/>', box, svg)


def shorten(svg):
    """The same picture in fewer bytes: short paths, numbers and colours, attributes in one order."""
    def value(name, v):
        if name == 'd':
            return short(v)
        if name in ('id', 'class', 'href') or name.startswith(('data-', 'aria-')):
            return v
        if name == 'style':
            v = v.replace(': ', ':').replace('; ', ';')
        v = colours(' ' + v)[1:]
        # 1.200 is 1.2, 0.5 is .5, 3.0 is 3
        return re.sub(r'(?<![\w#.])(\d*)\.(\d+)', lambda n: (n[1].lstrip('0') + '.' + n[2].rstrip('0')).rstrip('.') or '0', v)

    def tag(m):
        at = sorted(re.findall(r'\s([\w:-]+)="([^"]*)"', m[2]), key=lambda a: ORDER.get(a[0], 99))
        return '<%s%s%s>' % (m[1], ''.join(' %s="%s"' % (n, value(n, v)) for n, v in at), m[3])
    return re.sub(r'<(\w+)((?:\s+[\w:-]+="[^"]*")+)\s*(/?)>', tag, boxes(svg))


def straight(x, y, v):
    """Is this curve a line: both handles on it, and between its ends?"""
    dx, dy = v[4] - x, v[5] - y
    return all(abs((a - x) * dy - (b - y) * dx) < 1e-6 and min(0, dx) - 1e-6 <= a - x <= max(0, dx) + 1e-6
               and min(0, dy) - 1e-6 <= b - y <= max(0, dy) + 1e-6 for a, b in (v[:2], v[2:4]))


def short(d, by=1, places=1):
    """A path in as few bytes as it takes: each step from where it stands or from the origin, whichever is shorter (a tie
    stays relative, which repeats better), one decimal, no spare spaces. by makes it that many times smaller."""
    tok = re.findall(r'[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)', d)
    out, last, i, c = '', '', 0, 'M'
    x = y = sx = sy = 0.0

    def join(numbers, arc):
        s = ''
        for k, n in enumerate(numbers):
            # No space before a minus, nor before a dot when the number in front already has one: 1.5.5 is 1.5 and .5.
            # An arc's two flags are one digit each, so nothing need part them from what follows.
            tight = not s or n[0] == '-' or (arc and k in (4, 5)) or (n[0] == '.' and '.' in re.split(r'[ -]', s)[-1])
            s += n if tight else ' ' + n
        return s
    while i < len(tok):
        if tok[i].isalpha():
            c, i = tok[i], i + 1
        up = c.upper()
        v, i = [float(t) / (1 if up == 'A' and 2 <= k <= 4 else by) for k, t in enumerate(tok[i:i + ARGS[up]])], i + ARGS[up]
        if up == 'Z':
            out, last, x, y = out + 'z', 'z', sx, sy
            continue
        # Which numbers are places (the rest are an arc's radii and flags), and from where they count.
        at = {'H': [x], 'V': [y], 'A': [0, 0, 0, 0, 0, x, y]}.get(up, [x, y] * (len(v) // 2))
        if c.islower():
            v = [a + b for a, b in zip(v, at)]
        v = [round(a, places) for a in v]
        # Traced logos are full of curves that run dead straight.
        if up == 'C' and straight(x, y, v):
            up, v, at = 'L', v[4:], at[4:]
            if v == [round(x, 1), round(y, 1)]:
                continue
        if up == 'L' and v[1] == round(y, 1):
            up, v, at = 'H', v[:1], [x]
        elif up == 'L' and v[0] == round(x, 1):
            up, v, at = 'V', v[1:], [y]
        # A line back to the start just before a z: the z draws it.
        if up in 'LHV' and tok[i:i + 1] in (['z'], ['Z']) and (round((x if up == 'V' else v[0]) - sx, 1), round((y if up == 'H' else v[-1]) - sy, 1)) == (0, 0):
            x, y = sx, sy
            continue
        ways = []
        for cmd, numbers in ((up.lower(), [a - b for a, b in zip(v, at)]), (up, v)):
            s = join([num(n) for n in numbers], up == 'A')
            follows = cmd == last or cmd + last in ('lm', 'LM')
            ways.append(((s if s[0] == '-' else ' ' + s) if follows else cmd + s, cmd))
        # The first step of a path is a place. After that an absolute step has to save a few bytes: relative ones repeat.
        s, last = ways[1] if not out or len(ways[1][0]) + (0 if up == 'M' else 3) < len(ways[0][0]) else ways[0]
        out += s
        if up == 'M':
            sx, sy = v
            c = 'L' if c == 'M' else 'l'
        x, y = (v[0], y) if up == 'H' else (x, v[0]) if up == 'V' else v[-2:]
    return out


def lean(text, kind):
    """The published copy: comments and layout stay in the source, where people read them."""
    if kind == 'svg':
        text = re.sub(r'<!--.*?-->', '', text, flags=re.S)
        text = shorten(text)
        text = re.sub(r'>\s+<', '><', text)
        return re.sub(r'\s+(?=/?>)', '', text).strip()
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    if kind == 'js':
        text = re.sub(r'^\s*//.*$', '', text, flags=re.M)
        # No spaces round = , ; : ? { } ( ) & | outside strings and regular expressions. + and - keep theirs: a + +b
        parts = re.split(r"""('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|/(?:\\.|\[[^\]]*\]|[^/\\\[\s*])+/)""", text)
        parts[::2] = [re.sub(r' *([=,;:?{}()&|]+) *', r'\1', p) for p in parts[::2]]
        text = ''.join(parts)
    if kind == 'css':
        text = ' '.join(text.split())
        text = re.sub(r' *([{};]) *', r'\1', text.replace(': ', ':').replace(', ', ',')).replace(';}', '}')
        return colours(text)
    return '\n'.join(l.strip() for l in text.split('\n') if l.strip())


def indent(text, by):
    return '\n'.join(by + l if l.strip() else '' for l in text.rstrip('\n').split('\n'))


def blocks():
    src = open(SOURCE, encoding='utf-8').read()
    out = {}
    for name in sorted(set(n for names in PAGES.values() for n in names)):
        if name in SCRIPTS:
            out[name] = (JS % name, lean(open(JS % name, encoding='utf-8').read(), 'js'))
            continue
        m = re.search(BLOCK % (name, name), src, re.S)
        if not m:
            sys.exit('%s: no "@sync %s" block' % (SOURCE, name))
        out[name] = (SOURCE, indent(lean(expand_dark(m.group(1)), 'css'), INDENT))
    return out


def render(name, source, body):
    return ('/* @sync %s */ /* edit %s */\n%s\n%s/* @end %s */'
            % (name, source, body, INDENT, name))


def element(text, start):
    """The element that opens at start, up to and including its closing tag."""
    tag = re.match(r'<([\w-]+)', text[start:]).group(1)
    depth = 0
    for m in re.finditer(r'<%s\b[^>]*?(/?)>|</%s>' % (tag, tag), text[start:]):
        depth += -1 if m.group(0)[1] == '/' else 0 if m.group(1) else 1
        if depth == 0:
            return text[start:start + m.end()]
    raise ValueError('unclosed <%s>' % tag)


def coarse(svg):
    """The traced logos on the vehicles are drawn up to a hundred times too big and scaled down, so their numbers run to a
    hundredth of a pixel. Here they count in steps of a twentieth of a unit, which moves no edge by more than .025. One that
    is reused carries the scale itself, so nothing that uses it, on a vehicle or a station sign, has to know."""
    size = lambda t: max([float(v) for v in re.findall(r'(?:scale|matrix)\(([\d.]+)', t)] or [1])

    def path(m):
        name = re.search(r'\bid="([\w-]+)"', m[0])
        uses = [u for u in re.findall(r'<use\b[^>]*>', svg) if name and 'href="#%s"' % name[1] in u]
        n = int(.05 / max(size(u) for u in uses or [m[0]]))
        if n < 2 or 'stroke' in m[0] or (name and 'transform' in m[0]):
            return m[0]
        el = re.sub(r'(?<= d=")[^"]*', lambda d: short(d[0], n, 0), m[0])
        if name:
            return el.replace('<path', '<path transform="scale(%d)"' % n)
        return re.sub(r'(scale|matrix)\(([^)]*)\)', lambda t: '%s(%s)' % (t[1], ' '.join(
            '%.6g' % (float(v) * (n if k < 4 else 1)) for k, v in enumerate(t[2].split()))), el)
    return re.sub(r'<path\b[^>]*>', path, svg)


def vehicles(names):
    """The homepage's vehicles as symbols to <use> (#tpTrain and so on), with every logo and gradient they need.
    A name with a # is one part of a vehicle, by id."""
    home = open('index.html', encoding='utf-8').read()
    out = []
    for name in names:
        if name[0] == '#':
            out.append(element(home, home.rindex('<', 0, home.index(' id="%s"' % name[1:]))))
            continue
        el = element(home, home.index('<g class="kind" data-k="%s"' % name))
        out.append(re.sub(r'^<g [^>]*>', '<g id="%s">' % name, el))
    seen = 0
    while seen != len(out):
        seen = len(out)
        have = set(re.findall(r'\bid="([\w-]+)"', ''.join(out)))
        for ref in re.findall(r'(?:href="|url\()#([\w-]+)', ''.join(out)):
            if ref not in have:
                have.add(ref)
                at = home.index(' id="%s"' % ref)
                out.append(element(home, home.rindex('<', 0, at)))
    return re.sub(r'>\s+<', '><', shorten(coarse(''.join(out))))


def incursion():
    """assets/incursion.js, whole."""
    read = lambda f: open(f, encoding='utf-8').read()
    js = lean(read(INCURSION_FROM % 'js'), 'js')
    for mark, text in (('@css', lean(read(INCURSION_FROM % 'css'), 'css')),
                       ('@art', lean(read(ART % INCURSION_ART), 'svg')),
                       ('@song', base64.b64encode(open(INCURSION_SONG, 'rb').read()).decode())):
        if js.count("'%s'" % mark) != 1:
            sys.exit("%s: no '%s'" % (INCURSION_FROM % 'js', mark))
        js = js.replace("'%s'" % mark, json.dumps(text, ensure_ascii=False))
    return '/* Made by _build/core.py from _build/incursion/ and _build/art/%s.svg: edit those. */\n%s\n' % (INCURSION_ART, js)


def sync(check=False):
    """Returns the list of problems; writes the pages unless check is set."""
    src = blocks()
    problems = []
    page_re = r'/\* @sync %s \*/.*?/\* @end %s \*/'
    art_re = r'( *)<!-- @art %s -->.*?<!-- @end -->'
    for page, names in PAGES.items():
        s = open(page, encoding='utf-8').read()
        new = s
        for name in names:
            pat = page_re % (name, name)
            if not re.search(pat, new, re.S):
                problems.append('%s: no "@sync %s" block' % (page, name))
                continue
            new = re.sub(pat, lambda m, n=name: render(n, *src[n]), new, count=1, flags=re.S)
        for name in DRAWINGS[page]:
            pat = art_re % name
            if not re.search(pat, new, re.S):
                problems.append('%s: no "@art %s" block' % (page, name))
                continue
            if not os.path.exists(ART % name):
                problems.append('%s is missing' % (ART % name))
                continue
            art = open(ART % name, encoding='utf-8').read()
            new = re.sub(pat, lambda m, n=name: '%s<!-- @art %s -->\n%s\n%s<!-- @end -->'
                         % (m.group(1), n, indent(lean(art, 'svg'), m.group(1)), m.group(1)), new, count=1, flags=re.S)
        if page in VEHICLES:
            pat = r'( *)<!-- @vehicles -->.*?<!-- @end -->'
            if not re.search(pat, new, re.S):
                problems.append('%s: no "@vehicles" block' % page)
            new = re.sub(pat, lambda m: '%s<!-- @vehicles -->\n%s%s\n%s<!-- @end -->'
                         % (m.group(1), m.group(1), vehicles(VEHICLES[page]), m.group(1)), new, count=1, flags=re.S)
        for name in re.findall(r'<!-- @art ([\w-]+) -->', new):
            if name not in DRAWINGS[page]:
                problems.append('%s: "@art %s" is not listed in _build/core.py' % (page, name))
        if new != s:
            if check:
                problems.append('%s: differs from _build/ (run python3 _build/core.py)' % page)
            else:
                open(page, 'w', encoding='utf-8').write(new)
                print('updated', page)
    new = incursion()
    if not os.path.exists(INCURSION) or open(INCURSION, encoding='utf-8').read() != new:
        if check:
            problems.append('%s: differs from _build/ (run python3 _build/core.py)' % INCURSION)
        else:
            open(INCURSION, 'w', encoding='utf-8').write(new)
            print('updated', INCURSION)
    return problems


if __name__ == '__main__':
    found = sync(check='--check' in sys.argv)
    for p in found:
        print(p)
    sys.exit(1 if found else 0)
