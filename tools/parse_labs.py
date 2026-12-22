#!/usr/bin/env python3
"""Parse every lesson's lab sheet into exercises for the portal.

Reads the *_lab.zip files in the three course folders and writes
data/labs.json:  { "<pptx base>": [ {title, prompt, starter, expected, solution}, ... ] }
"""
import json
import os
import re
import zipfile

DATA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data')

COURSES = {
    '1a': os.environ.get('PYPATH_1A', '/Users/srinip/Downloads/1A-Python'),
    '1b': os.environ.get('PYPATH_1B', '/Users/srinip/Downloads/1B-Python'),
    '1c': os.environ.get('PYPATH_1C', '/Users/srinip/Downloads/1C-Python'),
}


def blocks(text):
    """```lang ... ``` fenced blocks, in order, with their language."""
    return re.findall(r'```(\w*)\n(.*?)```', text, re.S)


def solutions(md):
    """The '## Solutions' section holds one '### Exercise N' block per exercise."""
    if '## Solutions' not in md:
        return []
    tail = md.split('## Solutions', 1)[1]
    out = []
    for chunk in re.split(r'^###\s+Exercise\s+\d+:\s*', tail, flags=re.M)[1:]:
        m = re.search(r'```python\n(.*?)```', chunk, re.S)
        out.append(m.group(1).strip() if m else '')
    return out


def parse_sheet(md):
    out = []
    parts = re.split(r'^##\s+Exercise\s+\d+:\s*', md.split('## Solutions')[0], flags=re.M)
    for part in parts[1:]:
        title = part.split('\n', 1)[0].strip()
        body = part.split('\n', 1)[1] if '\n' in part else ''
        prompt = body.split('**Starter code**')[0].strip()
        prompt = re.sub(r'^\*\*.*?\*\*\s*$', '', prompt, flags=re.M).strip()
        fences = blocks(body)
        starter = next((t.strip() for lang, t in fences if lang == 'python'), '')
        text_out = [t.strip() for lang, t in fences if lang == 'text']
        expected = text_out[0] if text_out else ''
        solution = ''
        if '**Solution' in body:
            tail = body.split('**Solution')[-1]
            sol = re.search(r'```python\n(.*?)```', tail, re.S)
            if sol:
                solution = sol.group(1).strip()
        out.append({'title': title, 'prompt': prompt, 'starter': starter,
                    'expected': expected, 'solution': solution})
    sols = solutions(md)
    for i, e in enumerate(out):
        if i < len(sols) and sols[i]:
            e['solution'] = sols[i]
    return out


def main():
    index = json.load(open(os.path.join(DATA, 'lectures.json')))
    labs = {}
    total = 0
    for l in index:
        if not l.get('lab'):
            continue
        root = COURSES[l['course']]
        zpath = os.path.join(root, l['folder'], l['lab']['file'])
        if not os.path.exists(zpath):
            print('missing zip', zpath)
            continue
        with zipfile.ZipFile(zpath) as z:
            name = next((n for n in z.namelist() if n.endswith('_lab.md')), None)
            if not name:
                continue
            exercises = parse_sheet(z.read(name).decode('utf-8', 'replace'))
        if exercises:
            labs[l['pptx'][:-5]] = exercises
            total += len(exercises)
    json.dump(labs, open(os.path.join(DATA, 'labs.json'), 'w'), indent=1)
    print('lab decks', len(labs), 'exercises', total)


if __name__ == '__main__':
    main()
