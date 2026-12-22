#!/usr/bin/env python3
"""Build the portal's course index from the three course folders.

Usage: python3 tools/build_index.py
Writes data/lectures.json and data/sections.json (repo root, not portal/) with every lecture of 1A, 1B and 1C, in order.
"""
import csv
import glob
import json
import os
import re

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(REPO, 'data')

def _src(env, default):
    return os.environ.get(env, default)


COURSES = [
    ('1a', 'Python Basics', _src('PYPATH_1A', '/Users/srinip/Downloads/1A-Python')),
    ('1b', 'Python Advanced', _src('PYPATH_1B', '/Users/srinip/Downloads/1B-Python')),
    ('1c', 'Python AI Projects', _src('PYPATH_1C', '/Users/srinip/Downloads/1C-Python')),
]

# 1A has no curriculum CSV mapping, so read its folders directly
A_SECTIONS = [
    ('Section 01 - First Steps', 'First Steps', '01'),
    ('Section 02 - Input and Decisions', 'Input & Decisions', '02'),
    ('Section 03 - Loops and Control', 'Loops and Control', '03'),
    ('Section 04 - Functions', 'Functions', '04'),
    ('Section 05 - Data Structures', 'Data Structures', '05'),
    ('Section 06 - Strings and Collections', 'Strings and Collections', '06'),
]


def duration_label(sec):
    sec = (sec or '').strip()
    if ':' in sec:            # already m:ss
        return sec
    try:
        sec = float(sec)
    except (TypeError, ValueError):
        return ''
    return f'{int(sec) // 60}:{int(sec) % 60:02d}'


def real_folder(root, folder):
    """The CSV says Section_01_First_Steps; the folder on disk is 'Section 01 - First Steps'."""
    if os.path.isdir(os.path.join(root, folder)):
        return folder
    parts = folder.split('/')
    head = parts[0]
    m = re.match(r'Section_(\d+)([A-F]?)', head)
    if not m:
        return folder
    num, letter = m.group(1), m.group(2)
    for d in os.listdir(root):
        if d.startswith(f'Section {num}{letter}') and os.path.isdir(os.path.join(root, d)):
            rest = parts[1:]
            # some courses keep a folder per lecture, others put the files straight in the section
            if rest and os.path.isdir(os.path.join(root, d, rest[0])):
                return '/'.join([d] + rest)
            return d
    return folder


def from_csv(course_id, course_title, root):
    rows = list(csv.DictReader(open(os.path.join(root, 'Udemy_Curriculum.csv'), newline='', encoding='utf-8-sig')))
    out = []
    sec_names, sec_order = {}, []
    for r in rows:
        snum = r.get('Section #') or ''
        stitle = (r.get('Udemy section title') or '').strip()
        stitle = re.sub(r'^Section \d+[A-F]?:\s*', '', stitle)
        key = (snum, stitle)
        if key not in sec_names:
            sec_names[key] = len(sec_order) + 1
            sec_order.append(key)
        video = (r.get('Video file') or '').strip()
        base = os.path.basename(video)[:-4] if video else ''
        if not base:
            continue
        folder = os.path.dirname(video)
        m = re.match(r'S(\d+[A-F]?)_L(\d+)_(.*)', base)
        if not m:
            print('  skip', base)
            continue
        folder = real_folder(root, folder)
        lab = os.path.join(root, folder, base + '_lab.zip')
        pptx = base + '.pptx'
        out.append({
            'lec': int(m.group(2)),
            'section': sec_names[key],
            'slug': m.group(3),
            'title': (r.get('Udemy lecture title') or '').strip(),
            'video': f'media/{base}.mp4',
            'duration': 0,
            'durationLabel': duration_label(r.get('Length')),
            'slides': 0,
            'pptx': pptx,
            'script': base + '_script.md',
            'folder': folder,
            'lab': {'file': base + '_lab.zip'} if os.path.exists(lab) else None,
            'narrated': f'media/{base}_voiced_female.mp4',
            'narratedExists': os.path.exists(os.path.join(root, folder, base + '_voiced_female.mp4')),
            'course': course_id,
            'courseTitle': course_title,
        })
    sections = [{'n': i + 1, 'title': k[1], 'icon': f'{i + 1:02d}', 'course': course_id} for i, k in enumerate(sec_order)]
    return out, sections


def from_folders(course_id, course_title, root):
    out, sections = [], []
    for i, (folder, title, icon) in enumerate(A_SECTIONS, 1):
        sections.append({'n': i, 'title': title, 'icon': icon, 'course': course_id})
        d = os.path.join(root, folder)
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if not f.endswith('.pptx'):
                continue
            base = f[:-5]
            m = re.match(r'S(\d+)_L(\d+)_(.*)', base)
            if not m:
                continue
            lab = os.path.join(d, base + '_lab.zip')
            out.append({
                'lec': int(m.group(2)), 'section': i, 'slug': m.group(3),
                'title': '', 'video': f'media/{base}.mp4', 'duration': 0,
                'durationLabel': '', 'slides': 0, 'pptx': f,
                'script': base + '_script.md', 'folder': folder,
                'lab': {'file': base + '_lab.zip'} if os.path.exists(lab) else None,
                'narrated': f'media/{base}_voiced_female.mp4',
                'narratedExists': os.path.exists(os.path.join(d, base + '_voiced_female.mp4')),
                'course': course_id, 'courseTitle': course_title,
            })
    return out, sections


BLURBS = {'First Steps': 'Run Python, write comments, print, store values, use operators.', 'Input & Decisions': 'Read what the user types and let the program choose a path.', 'Loops & Control': 'Repeat work, stop early, skip items, count with range().', 'Functions': 'Write a block once, pass it values, hand a result back.', 'Data Structures': 'Lists, tuples, sets and dictionaries — groups of data.', 'Strings & Collections': 'Text, slicing, methods and the list comprehension shortcut.', 'Object-Oriented Python': 'Classes, objects, inheritance, methods and encapsulation.', 'Files & Errors': 'Read and write files, and handle what goes wrong with try/except.', 'Imports & Packages': 'Modules, aliases, pip, and organising your own packages.', 'Python Libraries': 'NumPy arrays, pandas DataFrames and matplotlib charts.', 'Beginner Projects': 'Small complete programs that use everything so far.', 'Advanced Functions & Expressions': 'lambda, map, filter, reduce and richer comprehensions.', 'Advanced Strings & Formatting': 'f-strings in depth, alignment, and text handling.', 'Advanced Programming Concepts': 'Iterators, generators, decorators and closures.', 'Advanced Object-Oriented Python': 'Properties, dunder methods, dataclasses and mixins.', 'Advanced Execution & Architecture': 'Context managers, threading, async and structure.', 'Design Patterns': 'The patterns you meet in real Python codebases.', 'Python Projects': 'Ten practical tools, from QR codes to a weather app.', 'Machine Learning Algorithms': 'The classic algorithms, one worked example each.', 'AI Projects': 'Sentiment, image classification, digit recognition.', 'Interview Q&A: Basics': 'The questions asked in a first Python interview.', 'Interview Q&A: Intermediate': 'Deeper questions on data, OOP and libraries.', 'Interview Q&A: Complex': 'Hard questions with worked answers.', 'Interview Q&A: Real Scenarios': 'What you would actually do on the job.', 'Python Best Practices': 'Style, structure, testing and review habits.'}


def main():
    lectures, sections = [], []
    for cid, ctitle, root in COURSES:
        if cid == '1a':
            lec, sec = from_csv(cid, ctitle, root)
        else:
            lec, sec = from_csv(cid, ctitle, root)
        offset = len(sections)
        for s in sec:
            s['n'] += offset
        for l in lec:
            l['section'] += offset
        lectures += lec
        sections += sec
    for s in sections:
        s['blurb'] = BLURBS.get(s['title'], '')

    # slide counts come from the extracted deck JSON (tools/extract_slides.py)
    deck_counts = {}
    for f in glob.glob(os.path.join(DATA, 'slides', '*.json')):
        try:
            deck_counts[os.path.basename(f)[:-5]] = len(json.load(open(f))['slides'])
        except Exception:
            pass
    for l in lectures:
        stem = (l.get('pptx') or '')[:-5]
        l['slides'] = deck_counts.get(stem, 0)
    for l in lectures:
        if not l['title']:
            l['title'] = l['slug'].replace('-', ' ').capitalize()
    out = os.path.join(DATA, 'lectures.json')
    json.dump(lectures, open(out, 'w'), indent=1)
    json.dump(sections, open(os.path.join(DATA, 'sections.json'), 'w'), indent=1)
    print('lectures', len(lectures), 'sections', len(sections))
    for cid, _, _ in COURSES:
        n = sum(1 for l in lectures if l['course'] == cid)
        print(' ', cid, n, 'lectures')


if __name__ == '__main__':
    main()
