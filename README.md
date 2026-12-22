# PyPath — the full Python series

Three courses, 25 sections, 203 lectures, about 896 minutes of video, 1,881 slides and 600 lab
exercises, plus an **interactive course portal you can publish on GitHub Pages**.

| Course | Level | Sections | Lectures | Lab exercises |
|---|---|---|---|---|
| **1A · Python Basics** | Beginner | 6 | 27 | 78 |
| **1B · Python Advanced** | Intermediate to advanced | 11 | 95 | 282 |
| **1C · Python AI Projects** | Projects, ML and interview practice | 8 | 81 | 240 |

Taught by **Srini Pusuluri** on the
[AI & Quantum Simplified](https://www.youtube.com/@AIQuantumSimplified) YouTube channel.

> **Start here:** [INSTALL.md](INSTALL.md) to install and run it, then
> [guide.html](guide.html) — the product guide, also linked from the top of the
> portal. The published build lives in `docs/` — see [docs/README.md](docs/README.md).

Built from the first six groups (lessons 1-26) of [python_live_tutor](https://github.com/srinipusuluri/python_live_tutor), plus a welcome lecture.

## What each lecture folder holds

| File | What it is | Where it goes in Udemy |
|---|---|---|
| `*.mp4` | Silent 1920x1080 H.264 video of the slides (a silent audio track is included so editors and Udemy accept it). Slide timings match the script. | Record your narration over it, then upload as the lecture video |
| `*.pptx` | The editable slide deck. The narration for each slide is in its speaker notes. | Optional: record straight from PowerPoint (Slide Show > Record) |
| `*_script.md` | Narration to read, slide by slide, with the time each slide starts | For you while recording |
| `*_lab.zip` | Lab sheet (`_lab.md`), starter file and solution file | Lecture > Resources > Downloadable file |
| `*_lab.md`, `*_lab_starter.py`, `*_lab_solution.py` | The same lab files, unzipped | Optional: paste the lab sheet into the lecture description |

Course-level files in this folder:

- `Python_Basics_Narration_Scripts.docx` and `.pdf`: every script in one document, for reading or printing.
- `Python_Basics_Lab_Workbook.docx` and `.pdf`: all 78 lab exercises with solutions. Attach it to the welcome lecture as a resource if you like.
- `Udemy_Curriculum.csv`: section and lecture titles, file names, video lengths and resources, in upload order.

## The interactive portal

| Path | What it is |
|---|---|
| `docs/` | **The published portal** — static site for GitHub Pages, all three courses, no lecture videos (about 35 MB, no build step, no server) |
| repo root | The full local build (`index.html`, `assets/`, `data/`, `files/`, `media/`), with the lecture videos (about 1.7 GB, not published) |
| `tools/` | Scripts used to build the index, slide data and labs, and to run Python locally |

In the portal a visitor can search and filter the 203 lessons; play any lecture as a slide
deck with speaker notes and a .pptx download; run the labs in an in-page Python console;
**Edit / Copy / Run** any code block; open any code in **Google Colab**; and read the
workbook PDF, the lab zips and the narration scripts without leaving the page.

**Publish it:** push this folder to GitHub, then **Settings > Pages > Source: Deploy from a
branch**, branch `main`, folder `/docs`. The site is live at
`https://<your-user>.github.io/<repo>/`.

**Run the full build locally** (with videos): `python3 -m http.server 8000` (from the repo root),
then open <http://127.0.0.1:8000>. On your own computer the console can also use your
installed Python: `python3 tools/runner.py` starts a small local helper on port 8770.

## Rights and credits

- Course content (lesson titles, slides, lab exercises, narration scripts, workbook) is
  original material written for this course by Srini Pusuluri, taught on the
  [AI & Quantum Simplified](https://www.youtube.com/@AIQuantumSimplified) channel.
- The portal shows his logo (photo) and a QR code to that channel on the main page; keep both
  when you reuse the site.
- The portal bundles three third-party libraries, unmodified, under their own licences:
  **pdf.js** 3.11.174 (Apache-2.0), **JSZip** 3.10.1 (MIT or GPLv3), **Pyodide** 0.26.4
  (MPL-2.0 loader). Keep their licence headers in `docs/vendor/` and the credits in
  `docs/README.md`.
- Nothing else in this repository is copied from a third party. If you add a picture, font,
  video or quotation from elsewhere, check that you may publish it before you push.

## Recording tip

Play the MP4 in your recorder (Camtasia, Clipchamp, OBS, ScreenFlow) and read the script; each slide stays up as long as its block takes at a relaxed pace (about 130 words a minute, plus a few seconds). If you'd rather set your own pace, record from the PowerPoint deck with its speaker notes instead.

## Curriculum


### Section 1: First Steps

| # | Lecture | Length | Folder |
|---|---|---|---|
| 1 | Welcome and How to Run Python | 2:23 | `Section_01_First_Steps/S01_L01_welcome-and-setup` |
| 2 | Comments | 4:35 | `Section_01_First_Steps/S01_L02_comments` |
| 3 | The print() Function | 4:43 | `Section_01_First_Steps/S01_L03_the-print-function` |
| 4 | Variables | 3:44 | `Section_01_First_Steps/S01_L04_variables` |
| 5 | Data Types | 3:35 | `Section_01_First_Steps/S01_L05_data-types` |
| 6 | Operators | 3:43 | `Section_01_First_Steps/S01_L06_operators` |

### Section 2: Input & Decisions

| # | Lecture | Length | Folder |
|---|---|---|---|
| 7 | Getting Input | 3:35 | `Section_02_Input_Decisions/S02_L07_getting-input` |
| 8 | Formatting Output | 3:26 | `Section_02_Input_Decisions/S02_L08_formatting-output` |
| 9 | if, elif and else | 3:58 | `Section_02_Input_Decisions/S02_L09_if-elif-and-else` |

### Section 3: Loops & Control

| # | Lecture | Length | Folder |
|---|---|---|---|
| 10 | The for Loop | 3:22 | `Section_03_Loops_Control/S03_L10_the-for-loop` |
| 11 | The while Loop | 3:26 | `Section_03_Loops_Control/S03_L11_the-while-loop` |
| 12 | Stopping Early with break | 3:18 | `Section_03_Loops_Control/S03_L12_stopping-early-with-break` |
| 13 | Skipping with continue | 3:05 | `Section_03_Loops_Control/S03_L13_skipping-with-continue` |
| 14 | The pass Placeholder | 3:27 | `Section_03_Loops_Control/S03_L14_the-pass-placeholder` |
| 15 | Counting with range() | 3:45 | `Section_03_Loops_Control/S03_L15_counting-with-range` |

### Section 4: Functions

| # | Lecture | Length | Folder |
|---|---|---|---|
| 16 | Defining Functions | 3:22 | `Section_04_Functions/S04_L16_defining-functions` |
| 17 | Function Parameters | 3:18 | `Section_04_Functions/S04_L17_function-parameters` |
| 18 | Return Values | 3:28 | `Section_04_Functions/S04_L18_return-values` |

### Section 5: Data Structures

| # | Lecture | Length | Folder |
|---|---|---|---|
| 19 | Lists | 3:25 | `Section_05_Data_Structures/S05_L19_lists` |
| 20 | Tuples | 3:18 | `Section_05_Data_Structures/S05_L20_tuples` |
| 21 | Sets | 3:21 | `Section_05_Data_Structures/S05_L21_sets` |
| 22 | Dictionaries | 3:27 | `Section_05_Data_Structures/S05_L22_dictionaries` |

### Section 6: Strings & Collections

| # | Lecture | Length | Folder |
|---|---|---|---|
| 23 | Strings | 3:08 | `Section_06_Strings_Collections/S06_L23_strings` |
| 24 | String Operators | 3:05 | `Section_06_Strings_Collections/S06_L24_string-operators` |
| 25 | String Slicing | 3:10 | `Section_06_Strings_Collections/S06_L25_string-slicing` |
| 26 | String Methods | 3:36 | `Section_06_Strings_Collections/S06_L26_string-methods` |
| 27 | List Comprehensions | 3:35 | `Section_06_Strings_Collections/S06_L27_list-comprehensions` |

## Udemy video checklist

- Resolution 1920x1080 (Udemy minimum is 720p), H.264, 30 fps, MP4 with fast start: done.
- Udemy asks for at least 30 minutes of video and 5 lectures for a paid course: this pack has about 94 minutes and 27 lectures.
- Audio: Udemy's quality review checks narration, so these videos need your voice-over before you publish.
