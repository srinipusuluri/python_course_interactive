# Lecture 34: Project: Unit Converter

**Section 11: Beginner Projects**  ·  Video length 3:56  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 34: Project: Unit Converter. Kilometres or miles? A converter answers in a second. In this project you wrap the maths in a reusable function and round the result neatly.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: convert kilometres and miles with one function, return None to signal an invalid choice and round results to two decimal places with round().

## Slide 3 · The big idea · 0:40–1:09

Convert distances between kilometers and miles. The program asks for a value and a direction, then uses a function and a conversion factor to calculate the result. Here are the key points. 1 km is about 0.621371 miles. Multiply for km, divide for mi. None means no result. round(result, 2) keeps two decimals.

## Slide 4 · Code walkthrough · 1:09–1:46

Let's look at the code. The convert distance function takes a value and a direction. For km it multiplies by the conversion factor, for mi it divides, and anything else returns None. We read the distance as a float and tidy the direction with strip and lower. If the result is None we ask again. Otherwise we pick the right unit name and print the result rounded to two decimals.

## Slide 5 · Run it: the output · 1:46–2:04

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 5 kilometres becomes 3.11 miles. The answer is rounded to two decimal places.

## Slide 6 · Tips and good habits · 2:04–2:25

A quick tip: 1 kilometer is approximately 0.621371 miles. Try converting 5 km and then 10 miles. And a good habit to build: A function makes conversion logic reusable. round(value, 2) displays two decimal places.

## Slide 7 · Remember this · 2:25–2:40

If you remember one thing from this lecture, make it this. This project combines functions, floating-point numbers, input validation, and rounding.

## Slide 8 · Lab time · 2:40–3:33

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Kilometres to miles: Convert each distance in kilometres to miles with the factor 0.621371 and print it like 5 km = 3.11 mi. Exercise 2, Both directions: Write convert_distance(value, direction) for km and mi that returns None otherwise. Print the rounded result or Choose km or mi. for each request. Exercise 3, Temperature converter: Write convert_temp(value, to) where to is "f" or "c". Print each reading converted, with one decimal and the unit, like 100.0 F. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:33–3:56

Great work. In this lecture you learned to convert kilometres and miles with one function, return None to signal an invalid choice and round results to two decimal places with round(). Next up: Lambda Functions. See you there.
