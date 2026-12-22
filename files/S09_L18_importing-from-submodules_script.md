# Lecture 18: Importing from Submodules

**Section 09: Imports & Packages**  ·  Video length 3:41  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 18: Importing from Submodules. Big packages are organised like folders inside folders. Knowing the full import path lets you reach exactly the module or class you need.

## Slide 2 · What you'll learn · 0:19–0:39

By the end of this lecture you'll be able to: explain how packages contain modules and submodules, import classes from nested modules with dotted paths and use pathlib, xml.etree and urllib.parse in practice.

## Slide 3 · The big idea · 0:39–1:06

Packages organize related modules into a directory hierarchy. You can import a submodule, for example from pathlib import Path or import xml.etree.ElementTree. Here are the key points. A package is a folder of modules. Dots walk down: xml.etree.ElementTree. from pathlib import Path. Use the path from the documentation.

## Slide 4 · Code walkthrough · 1:06–1:38

Let's look at the code. We import the date class from the datetime module, and the Path class from pathlib. Then we build a date for the ninth of December twenty twenty six and print just its year. Finally, we make a Path for notes dot t x t and print its suffix, which is the file extension.

## Slide 5 · Run it: the output · 1:38–1:55

Now let's run it. Here's what Python prints. Take a look at the output, and notice: date(...).year prints just 2026. Path("notes.txt").suffix prints .txt with its dot.

## Slide 6 · Tips and good habits · 1:55–2:15

A quick tip: A package can contain subpackages and modules; use the documented import path. And a good habit to build: Use the full module path when importing from a nested package.

## Slide 7 · Remember this · 2:15–2:29

If you remember one thing from this lecture, make it this. A submodule is a module located inside a package.

## Slide 8 · Lab time · 2:29–3:17

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Path parts: Import PurePosixPath from pathlib. For "data/reports/q4.csv", print its name, its stem and its parent. Exercise 2, Read some XML: Import xml.etree.ElementTree as ET. Parse the XML string, print the root tag, then a list of every member's text. Exercise 3, Split a URL: From urllib.parse import urlparse and parse_qs. Print the URL's netloc, its path, and the value of the page query parameter. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:17–3:41

Great work. In this lecture you learned to explain how packages contain modules and submodules, import classes from nested modules with dotted paths and use pathlib, xml.etree and urllib.parse in practice. Next up: Star Imports with import *. See you there.
