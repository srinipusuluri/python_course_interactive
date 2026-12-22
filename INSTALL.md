# PyPath — Install

PyPath is a course package: the teaching material for a complete Python programme, plus a
website that puts it in one place. This file is the short version. The full manual — every
feature, publishing online, troubleshooting — is **`guide.html`**, also linked as
*Product guide* at the top of the portal.

---

## What you need

| | |
|---|---|
| **A browser** | Chrome, Edge, Safari or Firefox, up to date. That is the whole requirement. |
| **Python 3** (optional) | Runs code with your own interpreter instead of the browser's, and re-runs the build scripts. |
| **Internet** (occasional) | First run of the in-page Python console, Google Colab, and the first PDF/Word/zip preview. |

No accounts, no database, no installers, no build step.

---

## 1 · Unzip

Put the folder wherever you like — Documents, an external drive, a shared folder. Keep its
subfolders together: the portal finds its material by relative path.

## 2 · Start the portal

Open a terminal in the unzipped folder and serve the site over HTTP. **Full package:** the
portal is at the top of the folder. **Light package:** the same site is in `docs/`.

```sh
cd PyPath
python3 -m http.server 8000
```

Now open **http://127.0.0.1:8000** in your browser.

On Windows use `python` instead of `python3` if that is the name on your system. To stop the
server, press `Ctrl`+`C`.

> **Do not double-click `index.html`.** Browsers block the data files a `file://` page asks
> for, and the portal will say "The course index could not be loaded". The one command above
> fixes it.

## 3 · Optional: use your own Python

The console works as it is. To run code with the Python on your computer — faster, and with
any packages you have installed — start the helper in a second terminal:

```sh
python3 tools/runner.py
```

It listens on `127.0.0.1:8770`, accepts code only from the portal on your machine, and stops
any program that runs longer than 15 seconds. The console badge reads **Python ready** once it
is up.

## 4 · Optional: publish it online

`docs/` is the same site made for the web (no lecture videos). In the full package it is
already there; in the light package it is the site you run.

1. Push the package to a public GitHub repository.
2. **Settings → Pages → Build and deployment** → source *Deploy from a branch*, branch
   `main`, folder `/docs`. Save.
3. Open `https://<your-user>.github.io/<repo>/`.

---

## What is where

```
PyPath/
├── index.html         the portal (full package: also docs/ without the videos)
├── assets/, data/     app code and the course index (lectures.json, labs.json, slides/*.json)
├── files/             every .pptx deck, lab .zip, narration script and workbook (flat)
├── media/             every lecture video (full package only)
├── docs/              the GitHub Pages copy (no videos, ~36 MB)
├── tools/             build scripts and the local Python helper
└── *.pdf / *.docx     the three lab workbooks and narration script books
```

## Quick check that it works

1. The page shows **203 lessons** and three course headings.
2. Click a lesson → **Watch** plays the deck, **Lab** opens the console.
3. In the console type `print(6*7)`, press **Run** → `42`.
4. Any code block → **Colab** opens Google Colab in a new tab with the code on your clipboard.

If one of these does not work, see section 9 of `guide.html`.

---

## Who made it

Srini Pusuluri — taught on the **AI & Quantum Simplified** YouTube channel:
<https://www.youtube.com/@AIQuantumSimplified>. The portal's main page carries the channel
link and a subscribe QR code.

## Rights

Course content is original material written for this course. The portal bundles three
third-party libraries under their own licences: **pdf.js** 3.11.174 (Apache-2.0),
**JSZip** 3.10.1 (MIT or GPLv3), **Pyodide** 0.26.4 (MPL-2.0). Keep their licence headers in
`vendor/` and this notice with the package.
