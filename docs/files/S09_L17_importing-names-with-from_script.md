# Lecture 17: Importing Names with from

**Section 09: Imports & Packages**  ·  Video length 3:40  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 17: Importing Names with from. Sometimes you only need one or two tools from a module. The from import style brings in just those names, so you can call them directly.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: import selected names with from module import name, call imported functions without the module prefix and keep imports explicit so their origin stays clear.

## Slide 3 · The big idea · 0:42–1:11

from module import name brings a selected function, class or value into the current namespace. You can then use it without prefixing the module name. Here are the key points. from math import sqrt, ceil. Call sqrt(49) with no math. prefix. Import only what you need. Separate several names with commas.

## Slide 4 · Code walkthrough · 1:11–1:42

Let's look at the code. The first line says from math import sqrt and ceil, so only those two names come into our program. Now we can call sqrt directly, without writing math and a dot. The square root of forty nine is printed. Then ceil rounds four point two up to the next whole number.

## Slide 5 · Run it: the output · 1:42–2:00

Now let's run it. Here's what Python prints. Take a look at the output, and notice: sqrt(49) gives 7.0, a float. ceil(4.2) rounds up to the integer 5.

## Slide 6 · Tips and good habits · 2:00–2:18

A quick tip: Import only what you need to keep the origin of names understandable. And a good habit to build: Use explicit imports to make dependencies clear.

## Slide 7 · Remember this · 2:18–2:32

If you remember one thing from this lecture, make it this. This syntax imports selected members from a module.

## Slide 8 · Lab time · 2:32–3:17

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Two math names: Import floor and sqrt from math. Print floor(9.9) and then sqrt(64). Exercise 2, Count letters: Import Counter from collections and print the two most common letters in "mississippi". Exercise 3, Grade report: Import mean and median from statistics, and ascii_uppercase from string. Print the mean and median of marks, then the first 5 capital letters. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:17–3:40

Great work. In this lecture you learned to import selected names with from module import name, call imported functions without the module prefix and keep imports explicit so their origin stays clear. Next up: Importing from Submodules. See you there.
