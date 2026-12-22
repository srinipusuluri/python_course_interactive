# PyPath — the full Python series

An interactive course portal for three Python courses — 25 sections, 203 lectures, 1,881
slides and 600 lab exercises: every lecture plays as a slide deck in the browser, every lab
runs in the page, and every deck and lab file can be viewed or downloaded.

| Course | Sections | Lectures | Lab exercises |
|---|---|---|---|
| 1A · Python Basics | 6 | 27 | 78 |
| 1B · Python Advanced | 11 | 95 | 282 |
| 1C · Python AI Projects | 8 | 81 | 240 |

Taught by **Srini Pusuluri** on the
[AI & Quantum Simplified](https://www.youtube.com/@AIQuantumSimplified) YouTube channel.
This build carries no lecture videos; the decks, labs, workbooks and the in-page Python
console are the lesson content.

Published with **GitHub Pages** — this folder (`docs/`) is the whole site.

## What a visitor can do

| | |
|---|---|
| **203 lessons** in 25 sections, 3 courses | Search and filter, per-lesson progress kept in the browser |
| **Slide decks** | Play any lecture slide by slide, with speaker notes, a slide strip, and a .pptx download |
| **Python console** | Type or paste Python and press **Run** — it runs in the page (Pyodide), nothing to install |
| **Lab exercises** | 600 exercises, each with **Run**, **Edit** (change the code in place), **Copy**, and **Colab** |
| **Google Colab** | Every Colab button opens `https://colab.research.google.com/notebook#create=true` and copies the code, so one paste runs it |
| **Files** | View a deck, a lab zip (sheet + starter + solution) or a narration script in the page; or open/download it |
| **PDFs** | The Lab Workbook and the Narration Scripts are read in an in-page PDF viewer |

## Publishing it

1. Put this repository on GitHub (public).
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`,
   folder **`/docs`**. Save.
3. The site appears at `https://<your-user>.github.io/<repo>/` in a minute or two.

The site is plain static files: no build step, no server, no keys.

## What is *not* in this build

The lecture **videos** are not published here. They are yours to host (Udemy, YouTube,
Vimeo, or a storage bucket); the slide decks in this build carry the same content, slide by
slide, with the speaker notes. Nothing else is missing: all 27 decks, all 78 labs, the
workbook and the scripts are included.

## Layout

```
docs/
  index.html            the portal (open it directly, or through GitHub Pages)
  assets/style.css      styles
  assets/app.js         the app: curriculum, deck player, console, viewers
  data/lectures.json    the course index (titles, sections, slides, labs, files)
  data/slides/*.json    one rendered deck per lesson (text, layout, colours)
  files/                .pptx decks, lab .zip files, scripts, workbook and script PDFs/DOCX
  vendor/               pdf.js, JSZip, Pyodide loader (see LICENSES below)
```

## Licences and credits

The portal code in this folder is yours to publish. The three third-party libraries are
included unmodified, under their own licences:

| Library | Version | Licence | Used for |
|---|---|---|---|
| [pdf.js](https://github.com/mozilla/pdf.js) | 3.11.174 | Apache License 2.0 | reading the workbook PDFs in the page |
| [JSZip](https://github.com/Stuk/jszip) | 3.10.1 | MIT (or GPLv3) | reading lab `.zip` files in the page |
| [Pyodide](https://pyodide.org) | 0.26.4 | MPL-2.0 (loader script) | running Python in the page |

Keep the licence headers in `vendor/pdfjs/pdf.min.js`, `vendor/jszip.min.js` and
`vendor/pyodide/pyodide.js`, and keep this table with the site. Pyodide downloads its own
runtime from the jsDelivr CDN the first time a visitor runs code, so the in-page console
needs an internet connection; Colab is offered as the alternative.

Course content (lesson titles, slides, lab exercises, narration scripts, workbook) is
original material written for this course. If you reuse any outside text, picture or video,
make sure you have the right to publish it before pushing.
