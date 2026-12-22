"""Extract a course's .pptx decks into JSON the portal can render interactively.

Usage:  python3 tools/extract_slides.py <course_root> <out_dir>
Writes <out_dir>/<deck>.json, one per .pptx found in the course's Section * folders.
"""
import zipfile, re, json, os, glob, html
import xml.etree.ElementTree as ET

A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
P = '{http://schemas.openxmlformats.org/presentationml/2006/main}'

THEME = ['dk1', 'lt1', 'dk2', 'lt2', 'accent1', 'accent2', 'accent3',
         'accent4', 'accent5', 'accent6', 'hlink', 'folHlink']


def theme_colors(z):
    th = z.read('ppt/theme/theme1.xml').decode()
    i = th.find('<a:clrScheme')
    seg = th[i:th.find('</a:clrScheme>', i)]
    cm = {}
    for name in THEME:
        m = re.search(r'<a:%s>(?:<a:(?:srgbClr|sysClr)[^>]*?(?:val|lastClr)="([0-9A-Fa-f]{6})"[^>]*/>)' % name, seg)
        cm[name] = m.group(1) if m else '000000'
    # every deck also uses schemeClr bg2 / tx2: map them to the real lt2 / dk2 values
    cm['bg1'], cm['tx1'] = cm['lt1'], cm['dk1']
    cm['bg2'], cm['tx2'] = cm['lt2'], cm['dk2']
    return cm


def clr(el, cm):
    if el is None:
        return None
    t = el.tag.split('}')[1]
    if t == 'srgbClr':
        return '#' + el.get('val')
    if t == 'sysClr':
        return '#' + (el.get('lastClr') or '000000')
    if t == 'schemeClr':
        return '#' + cm.get(el.get('val'), '000000')
    if t == 'prstClr':
        return {'black': '#000000', 'white': '#ffffff'}.get(el.get('val'), '#000000')
    return None


def parse_slide(xml, cm):
    root = ET.fromstring(xml)
    out = []
    for el in list(root.find('.//' + P + 'spTree')):
        if el.tag.split('}')[1] not in ('sp', 'pic'):
            continue
        xf = el.find('.//' + A + 'xfrm')
        if xf is None:
            continue
        off, ext = xf.find(A + 'off'), xf.find(A + 'ext')
        if off is None or ext is None:
            continue
        sh = {'x': int(off.get('x')), 'y': int(off.get('y')),
              'w': int(ext.get('cx')), 'h': int(ext.get('cy'))}
        geom = el.find('.//' + A + 'prstGeom')
        sh['g'] = geom.get('prst') if geom is not None else 'rect'
        spPr = el.find('.//' + P + 'spPr')
        sh['fill'] = None
        sh['ln'] = None
        if spPr is not None:
            for c in list(spPr):
                t = c.tag.split('}')[1]
                if t == 'solidFill' and len(c):
                    sh['fill'] = clr(c[0], cm)
                elif t == 'ln':
                    sf = c.find(A + 'solidFill')
                    if sf is not None and len(sf):
                        sh['ln'] = clr(sf[0], cm)
        paras = []
        tb = el.find('.//' + P + 'txBody')
        if tb is not None:
            for p in tb.findall(A + 'p'):
                runs = []
                for r in p.findall(A + 'r'):
                    tt = r.find(A + 't')
                    rPr = r.find(A + 'rPr')
                    d = {'t': (tt.text if tt is not None and tt.text else '')}
                    if rPr is not None:
                        sf = rPr.find(A + 'solidFill')
                        if sf is not None and len(sf):
                            d['c'] = clr(sf[0], cm)
                        if rPr.get('b') == '1':
                            d['b'] = 1
                        if rPr.get('i') == '1':
                            d['i'] = 1
                        if rPr.get('sz'):
                            d['sz'] = int(rPr.get('sz')) / 100
                        lat = rPr.find(A + 'latin')
                        if lat is not None:
                            d['f'] = lat.get('typeface')
                    runs.append(d)
                if not runs:
                    continue
                pd = {'r': runs}
                pPr = p.find(A + 'pPr')
                if pPr is not None:
                    if pPr.get('algn'):
                        pd['a'] = pPr.get('algn')
                    lh = pPr.find(A + 'lnSpc')
                    if lh is not None:
                        pct = lh.find(A + 'spcPct')
                        if pct is not None:
                            pd['lh'] = int(pct.get('val')) / 100000
                paras.append(pd)
        if paras:
            sh['p'] = paras
        if paras or sh['fill'] or sh['ln']:
            out.append(sh)
    return out


def notes_for(z, n):
    p = 'ppt/notesSlides/notesSlide%d.xml' % n
    if p not in z.namelist():
        return None
    ts = [html.unescape(t) for t in re.findall(r'<a:t>(.*?)</a:t>', z.read(p).decode(), re.S) if t.strip()]
    ts = [t for t in ts if not re.fullmatch(r'\d+', t.strip())]
    return ' '.join(ts) or None


def rel_map(rels):
    m = {}
    for tag in re.findall(r'<Relationship\b[^>]*>', rels):
        rid = re.search(r'Id="(rId\d+)"', tag)
        tgt = re.search(r'Target="([^"]+)"', tag)
        if rid and tgt:
            m[rid.group(1)] = tgt.group(1)
    return m


def bg_of(xml):
    """The slide/layout background colour, if it sets one."""
    m = re.search(r'<p:bg>.*?</p:bg>', xml, re.S)
    if not m:
        return None
    c = re.search(r'<a:(?:srgbClr|sysClr)[^>]*?(?:val|lastClr)="([0-9A-Fa-f]{6})"', m.group(0))
    return '#' + c.group(1) if c else None


def slide_bg(z, slide_path, xml):
    """PowerPoint backgrounds are inherited: slide -> its layout -> master."""
    bg = bg_of(xml)
    if bg:
        return bg
    rels_path = slide_path.rsplit('/', 1)[0] + '/_rels/' + slide_path.rsplit('/', 1)[1] + '.rels'
    try:
        rm = rel_map(z.read(rels_path).decode())
    except KeyError:
        return None
    for rid, tgt in rm.items():
        if 'slideLayout' in tgt:
            lp = 'ppt/' + tgt.replace('../', '')
            lxml = z.read(lp).decode()
            bg = bg_of(lxml)
            if bg:
                return bg
            lrels = lp.rsplit('/', 1)[0] + '/_rels/' + lp.rsplit('/', 1)[1] + '.rels'
            try:
                for r2, t2 in rel_map(z.read(lrels).decode()).items():
                    if 'slideMaster' in t2:
                        mp = 'ppt/' + t2.replace('../', '')
                        bg = bg_of(z.read(mp).decode())
                        if bg:
                            return bg
            except KeyError:
                pass
    return None


def convert(path, outdir):
    z = zipfile.ZipFile(path)
    cm = theme_colors(z)
    pres = z.read('ppt/presentation.xml').decode()
    w = int(re.search(r'<p:sldSz[^>]*cx="(\d+)"', pres).group(1))
    h = int(re.search(r'<p:sldSz[^>]*cy="(\d+)"', pres).group(1))
    ids = re.findall(r'<p:sldId id="\d+" r:id="(rId\d+)"/>', pres)
    rm = rel_map(z.read('ppt/_rels/presentation.xml.rels').decode())
    slides = []
    for n, rid in enumerate(ids, 1):
        tgt = rm[rid]
        p = tgt.lstrip('/') if tgt.startswith('/') else 'ppt/' + tgt
        xml = z.read(p).decode()
        slides.append({'shapes': parse_slide(xml, cm), 'notes': notes_for(z, n),
                       'bg': slide_bg(z, p, xml)})
    base = os.path.basename(path)[:-5]
    out = os.path.join(outdir, base + '.json')
    with open(out, 'w') as f:
        json.dump({'w': w, 'h': h, 'colors': cm, 'slides': slides}, f, separators=(',', ':'))
    return out, len(slides)



if __name__ == '__main__':
    import sys
    root = sys.argv[1] if len(sys.argv) > 1 else '.'
    outdir = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'slides')
    os.makedirs(outdir, exist_ok=True)
    total = 0
    for sec in sorted(glob.glob(os.path.join(root, 'Section *'))):
        for f in sorted(glob.glob(os.path.join(sec, '*.pptx'))):
            try:
                _, n = convert(f, outdir)
                total += n
            except Exception as e:
                print('skip', f, e)
    print('decks:', len(glob.glob(os.path.join(outdir, '*.json'))), 'slides:', total)
