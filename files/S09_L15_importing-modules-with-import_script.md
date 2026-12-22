# Lecture 15: Importing Modules with import

**Section 09: Imports & Packages**  ·  Video length 3:57  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 15: Importing Modules with import. You do not have to write everything yourself. With one import line, Python hands you ready-made tools from its huge standard library.

## Slide 2 · What you'll learn · 0:19–0:40

By the end of this lecture you'll be able to: load a module into your program with import, use module members with the module.member style and combine tools from more than one standard module.

## Slide 3 · The big idea · 0:40–1:11

import loads a module so you can use its functions, classes and values. A module is usually a Python file. Use the module name before a member, such as math.sqrt(). Here are the key points. import math loads the math module. Use a dot: math.sqrt(25). Values live in modules too: math.pi. The standard library needs no pip.

## Slide 4 · Code walkthrough · 1:11–1:46

Let's look at the code. The first line imports the math module, so all of its tools are now available. Next we call math dot sqrt with twenty five, which returns the square root. Notice we write the module name, a dot, and then the function name. The last line prints math dot pi, which is a value stored inside the module rather than a function.

## Slide 5 · Run it: the output · 1:46–2:04

Now let's run it. Here's what Python prints. Take a look at the output, and notice: math.sqrt(25) returns the float 5.0, not 5. math.pi prints with many decimal places.

## Slide 6 · Tips and good habits · 2:04–2:26

A quick tip: The Python standard library includes many modules; you do not need pip to install them. And a good habit to build: Using module.member makes it clear where a function or value comes from.

## Slide 7 · Remember this · 2:26–2:41

If you remember one thing from this lecture, make it this. import makes code from another module available to your program.

## Slide 8 · Lab time · 2:41–3:33

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Root and pi: Import math. Print the square root of 144, then print math.pi rounded to 3 decimal places. Exercise 2, Floor, ceil and gcd: Using the math module, print math.floor(7.8), math.ceil(7.2) and the greatest common divisor of 12 and 18, each on its own line. Exercise 3, Two modules: Import math and statistics. Write area(r) returning the circle area, print area(3) with 2 decimals, then print the mean of [2, 4, 9]. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:33–3:57

Great work. In this lecture you learned to load a module into your program with import, use module members with the module.member style and combine tools from more than one standard module. Next up: Import Aliases with as. See you there.
