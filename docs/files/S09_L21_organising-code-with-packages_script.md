# Lecture 21: Organising Code with Packages

**Section 09: Imports & Packages**  ·  Video length 3:59  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 21: Organising Code with Packages. As projects grow, one file is not enough. Packages let you sort your modules into clear folders, so code is easy to find, test and reuse.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: describe a typical project layout with packages, explain the role of an __init__.py file and build and import a tiny package of your own.

## Slide 3 · The big idea · 0:42–1:15

A package is a way to organize Python modules into folders. A typical project separates reusable code, tests, configuration and application entry points. __init__.py can mark a regular package and define package initialization. Here are the key points. A package is a folder of modules. __init__.py marks a regular package. Keep app, helpers and tests apart. Import with dots: helpers.text_tools.

## Slide 4 · Code walkthrough · 1:15–1:52

Let's look at the code. The comments sketch a project. At the top is app dot p y, the entry point. Next is a helpers folder, which is a package because it has an init file, and inside it is a text tools module. A separate tests folder holds the tests for those tools. The only real line of Python prints a short message about one project with organized modules.

## Slide 5 · Run it: the output · 1:52–2:12

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Only one line prints, because the layout is comments. The folder tree in comments never runs.

## Slide 6 · Tips and good habits · 2:12–2:29

A quick tip: Modern Python also supports namespace packages, which may omit __init__.py. And a good habit to build: Keep modules focused and give packages clear responsibilities.

## Slide 7 · Remember this · 2:29–2:43

If you remember one thing from this lecture, make it this. Packages help organize and reuse code across larger projects.

## Slide 8 · Lab time · 2:43–3:36

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Find the packages: From the file list, print the sorted top-level folders, then the sorted folders that contain an __init__.py file. Exercise 2, Build a package: Inside the temp folder, add an empty __init__.py and text_tools.py with shout(s) returning s.upper() plus "!". Put tmp on sys.path, import shout and print shout("hi"). Exercise 3, Exports in __init__: Make __init__.py import shout from .text_tools and set VERSION = "1.0". Then import helpers and print helpers.shout("ok") and helpers.VERSION. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:36–3:59

Great work. In this lecture you learned to describe a typical project layout with packages, explain the role of an __init__.py file and build and import a tiny package of your own. Next up: NumPy Arrays. See you there.
