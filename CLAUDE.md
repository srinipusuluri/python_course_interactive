# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

"PyPath": a static, no-build course portal for three Python courses (1A Basics, 1B Advanced, 1C AI Projects; 203 lectures, 600 labs), plus the course content it serves. There is no package manager, test suite, linter or bundler. Not a git repository.

## Running

```sh
python3 -m http.server 8000     # from repo root, then open http://127.0.0.1:8000
python3 tools/runner.py         # optional: local Python runner for the in-page console (port 8770+)
```

Never open `index.html` via `file://`; the portal `fetch()`es `data/*.json` and fails. `docs/` is a self-contained copy of the same site (no `media/`) for GitHub Pages and can be served the same way from inside `docs/`.

## Architecture

- **Frontend**: `index.html` + `assets/app.js` (single ~1,460-line vanilla JS file, no framework) + `assets/style.css`. `guide.html` is the product manual.
- **Data-driven**: on load `app.js` fetches `data/lectures.json`, `data/sections.json`, `data/labs.json` (and `data/resources.json` for workbook PDFs). Per-lecture slide decks are rendered from `data/slides/<pptx-base>.json`. Everything is keyed by the deck base name, e.g. `S02_L09_if-elif-and-else`; `lectures.json` entries carry `pptx`, `script`, `video`, `narrated`, `lab`, `course` (`1a|1b|1c`).
- **Per-lecture assets** live flat in `files/` (`<key>.pptx`, `<key>_script.md`, `<key>_lab.zip`) and `media/` (`<key>.mp4`, `<key>_voiced_female.mp4`). Paths in the JSON are relative to the site root. The top-level `*.pdf`/`*.docx` are the per-course workbooks and narration scripts (listed in `resources.json`).
- **Code execution** (the in-page console and labs), in order of use: Pyodide in the browser (`vendor/pyodide`) by default; if `http://127.0.0.1:8770/` answers, `tools/runner.py` (`LOCAL_RUNNER` in `app.js`). `api/run.py` is a CGI-style alternative that expects a server routing `POST /api/run.py`; plain `http.server` does not run it. `vendor/` holds third-party pdf.js, JSZip, Pyodide; keep their licence headers.
- **`docs/` is a duplicate, not a symlink** (see "Root vs `docs/`" below); changes to the portal must be applied to both trees.

## Build scripts (`tools/`)

`build_index.py` (-> `data/lectures.json`, `sections.json`), `parse_labs.py` (-> `data/labs.json` from `*_lab.zip`), `extract_slides.py <course_root> <out_dir>` (pptx -> slide JSON). They write into this repo's `data/`, but read from the author's original per-course folders, located via env vars `PYPATH_1A`, `PYPATH_1B`, `PYPATH_1C` (defaults `/Users/srinip/Downloads/1A-Python` etc., which have `Section NN - …/` layouts and a `portal/` subfolder).

**Caution:** 1A and 1C both had a lecture named `S01_L01_welcome-and-setup`; since `files/` and `media/` are flat, one overwrote the other. The 1C one is now `S01_L01_ai-welcome-and-setup` (hand-edited in `lectures.json`, not by the scripts). Re-running `build_index.py` will regenerate the old colliding names and undo that; re-apply it or add a rename step first.

## Root vs `docs/`

`docs/` differs from the root only deliberately: no `media/`, `video`/`narrated` are `null` in its `lectures.json`, and its `app.js` renders the slide deck instead of a `<video>` player. Keep the two `app.js` files in step by hand otherwise. Workbooks (`*.pdf`/`*.docx`) are copied into `files/` in both trees because `index.html` links them as `files/…`.
