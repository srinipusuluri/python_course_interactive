# Lecture 16: Import Aliases with as

**Section 09: Imports & Packages**  ·  Video length 3:59  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 16: Import Aliases with as. Long module names get tiring to type. The as keyword lets you pick a short nickname, and the whole Python world shares some famous ones.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: give a module a short local name with import as, rename a single imported function or class and recognise common aliases like np and pd.

## Slide 3 · The big idea · 0:41–1:14

The as keyword gives an imported module or object a shorter local name. Aliases are common in data science, such as import numpy as np and import pandas as pd. Here are the key points. import math as m creates an alias. Use the alias: m.factorial(5). from x import y as z renames one name. Stick to well known aliases.

## Slide 4 · Code walkthrough · 1:14–1:50

Let's look at the code. We import the math module but call it m, which is our alias. From now on we write m instead of math. The second line uses m dot factorial with five, which multiplies five times four times three times two times one. The last line takes the square root of eighty one with m dot sqrt and rounds it to one decimal place.

## Slide 5 · Run it: the output · 1:50–2:10

Now let's run it. Here's what Python prints. Take a look at the output, and notice: m.factorial(5) prints 120 as a whole number. The rounded square root of 81 prints as 9.0.

## Slide 6 · Tips and good habits · 2:10–2:28

A quick tip: Follow widely used aliases so other Python developers recognize your code. And a good habit to build: Aliases shorten repeated references without changing the imported module.

## Slide 7 · Remember this · 2:28–2:44

If you remember one thing from this lecture, make it this. An alias is an alternate name for an imported module or object.

## Slide 8 · Lab time · 2:44–3:35

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Short math name: Import math as m and print the factorial of 6, then the value of m.pow(2, 10). Exercise 2, Stats alias: Import statistics as st. For scores = [80, 90, 100, 70], print the mean and then the median. Exercise 3, Alias a class: Import datetime as dt and Counter as Tally. Print the weekday name of 25 December 2026, then the most common letter in "banana" with Tally. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:35–3:59

Great work. In this lecture you learned to give a module a short local name with import as, rename a single imported function or class and recognise common aliases like np and pd. Next up: Importing Names with from. See you there.
