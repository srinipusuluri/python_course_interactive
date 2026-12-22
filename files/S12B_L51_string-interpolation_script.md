# Lecture 51: String Interpolation

**Section 12B: Advanced Strings & Formatting**  ·  Video length 3:42  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 51: String Interpolation. Inserting live values into text is called interpolation. Beyond f-strings, Python has a safe Template class and lets even the format itself change at run time.

## Slide 2 · What you'll learn · 0:20–0:39

By the end of this lecture you'll be able to: fill dollar-sign placeholders with string.Template, build dynamic width and precision with nested braces and call functions and methods inside an f-string.

## Slide 3 · The big idea · 0:39–1:08

Interpolation means inserting dynamic values into text. Besides f-strings, string.Template is a safe choice for user-supplied templates, and nested braces let the format itself be dynamic. Here are the key points. Template uses $name placeholders. substitute() fills every placeholder. {x:{w}.{p}f} sets the format at run time. Never use eval() to build text.

## Slide 4 · Code walkthrough · 1:08–1:42

Let's look at the code. We import Template from the string module. The template has dollar name and dollar count, and substitute fills them in. Next, width, precision and value are variables, and nested braces use them inside the format spec, so pi prints in ten spaces with two decimals. Last, an f-string calls join and len to build a shopping list line.

## Slide 5 · Run it: the output · 1:42–2:03

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 3.14 is padded to a width of 10 inside the brackets. join and len run inside the f-string.

## Slide 6 · Tips and good habits · 2:03–2:21

A quick tip: Never use eval() to interpolate text; use f-strings or Template instead. And a good habit to build: f-strings can compute the format spec itself: f'{x:{width}.{prec}f}'.

## Slide 7 · Remember this · 2:21–2:34

If you remember one thing from this lecture, make it this. Interpolation means inserting dynamic values into text.

## Slide 8 · Lab time · 2:34–3:21

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Template greeting: Use Template to fill $name and $city and print Welcome Ana to Dallas! Exercise 2, Dynamic width: For each width in widths, print the word hi right-aligned inside square brackets using a nested {width} in the format spec. Exercise 3, Safe substitution: Print t.safe_substitute(name="Leo") to keep the missing $code. Then fill both values from the dict info with substitute() and print it. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:21–3:42

Great work. In this lecture you learned to fill dollar-sign placeholders with string.Template, build dynamic width and precision with nested braces and call functions and methods inside an f-string. Next up: Decorators. See you there.
