"""Checks the Craigslist Chronicles site folder before you push it to GitHub.
Usage:  python check_site.py          (run it inside the web folder)
        python check_site.py path/to/web
Needs only Python 3."""
import os, re, sys, glob, urllib.parse

root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
problems, notes = [], []

def exact(path):
    """True only if every part of the path exists with exactly this spelling (GitHub is case-sensitive)."""
    rel = os.path.relpath(path, root)
    cur = root
    for part in rel.split(os.sep):
        if part == '.':
            continue
        if part == '..' or part not in os.listdir(cur):
            return False
        cur = os.path.join(cur, part)
    return True

pages = sorted(glob.glob(os.path.join(root, '**', '*.html'), recursive=True))
if not pages:
    sys.exit('No .html files found. Run this inside the web folder.')

if not os.path.exists(os.path.join(root, '.nojekyll')):
    problems.append('.nojekyll is missing (add an empty file with that name)')
if not os.path.exists(os.path.join(root, 'index.html')):
    problems.append('index.html is missing in the root')

for f in glob.glob(os.path.join(root, '**', '*'), recursive=True):
    if os.path.isfile(f) and os.path.getsize(f) > 100 * 1024 * 1024:
        problems.append('Over GitHub 100 MB limit: ' + os.path.relpath(f, root))

ref = re.compile(r'''(?:href|src)=["']([^"'#]+)(?:#[^"']*)?["']|url\(([^)]+)\)''')
used = set()
for p in pages:
    html = open(p, encoding='utf-8', errors='replace').read()
    base = os.path.dirname(p)
    for m in ref.finditer(html):
        t = (m.group(1) or m.group(2)).strip('"\' ')
        if re.match(r'^(https?:|mailto:|data:|//)', t) or not t:
            continue
        t = urllib.parse.unquote(t.split('?')[0])
        target = os.path.normpath(os.path.join(base, t))
        if os.path.isdir(target):
            target = os.path.join(target, 'index.html')
        used.add(target)
        if not os.path.exists(target):
            problems.append('%s -> missing: %s' % (os.path.relpath(p, root), t))
        elif not exact(target):
            problems.append('%s -> wrong capitalisation: %s' % (os.path.relpath(p, root), t))
    if '<style' not in html and p.endswith('.html') and os.sep + 'read' + os.sep in p:
        problems.append('no <style> block: ' + os.path.relpath(p, root))
    if html.count('**') > 0:
        problems.append('raw ** markers left in: ' + os.path.relpath(p, root))

reads = sorted(glob.glob(os.path.join(root, 'read', '*.html')))
for p in reads:
    html = open(p, encoding='utf-8', errors='replace').read()
    if len(re.sub(r'<[^>]+>', '', html)) < 800:
        problems.append('page looks nearly empty: ' + os.path.relpath(p, root))
    if 'id="hk"' not in html:
        notes.append('no per-chapter styling block: ' + os.path.relpath(p, root))

for f in glob.glob(os.path.join(root, 'img', '*')) + glob.glob(os.path.join(root, 'fonts', '*')):
    if os.path.normpath(f) not in used:
        notes.append('unused file: ' + os.path.relpath(f, root))

print('%d pages checked, %d reader pages' % (len(pages), len(reads)))
print('\nPROBLEMS (%d):' % len(problems))
for x in problems[:80]:
    print('  -', x)
print('\nNOTES (%d):' % len(notes))
for x in notes[:40]:
    print('  -', x)
if not problems:
    print('\nAll links, images and fonts resolve.')
