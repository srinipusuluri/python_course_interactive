# Lecture 19: Star Imports with import *

**Section 09: Imports & Packages**  ·  Video length 3:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 19: Star Imports with import *. The star import pulls in a whole module's names at once. It looks handy, but it can quietly overwrite your own names, so you should know how it behaves.

## Slide 2 · What you'll learn · 0:23–0:44

By the end of this lecture you'll be able to: describe what from module import star brings in, spot how a star import can overwrite existing names and control star imports with the __all__ list.

## Slide 3 · The big idea · 0:44–1:19

from module import * imports names that the module exposes for star imports. It can make code shorter, but it may overwrite existing names and make it unclear where a name came from. Here are the key points. from math import * copies many names. It can hide where a name came from. It may overwrite your own variables. Prefer explicit imports in real code.

## Slide 4 · Code walkthrough · 1:19–1:50

Let's look at the code. This lesson shows the recommended style instead of the star. We import just pi and sqrt from math, by name. Then we print pi rounded to two decimal places, and the square root of sixteen. Because the names are listed, anyone reading the file knows exactly where pi and sqrt came from.

## Slide 5 · Run it: the output · 1:50–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: round(pi, 2) shortens pi to 3.14. sqrt(16) prints 4.0 as a float.

## Slide 6 · Tips and good habits · 2:08–2:27

A quick tip: This lesson demonstrates the syntax. In production code, prefer explicit imports. And a good habit to build: Avoid import * in most application code because it reduces clarity.

## Slide 7 · Remember this · 2:27–2:42

If you remember one thing from this lecture, make it this. Star import brings many names into the current namespace at once.

## Slide 8 · Lab time · 2:42–3:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Star import demo: Using from math import *, print floor(3.7), ceil(3.2) and factorial(4) on one line, separated by spaces. Exercise 2, Name collision: Print pow, then run from math import * and print type(pow).__name__ to see that your variable was overwritten. Exercise 3, Control with __all__: The shapes module lists only square in __all__. Star import it, print square(5), then print whether cube is in globals(). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:30–3:54

Great work. In this lecture you learned to describe what from module import star brings in, spot how a star import can overwrite existing names and control star imports with the __all__ list. Next up: Installing Packages with pip. See you there.
