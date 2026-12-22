# Lecture 44: Nested Functions

**Section 12A: Advanced Functions & Expressions**  ·  Video length 3:58  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 44: Nested Functions. Sometimes a function needs a small helper that nobody else should use. You can define that helper right inside the function, keeping your code tidy and private.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: define a helper function inside another function, use the outer function's variables inside the helper and keep helpers private to the function that uses them.

## Slide 3 · The big idea · 0:41–1:10

A function can be defined inside another function. The inner function is private to the outer one and can use its variables. Here are the key points. def inside def makes a helper. The helper sees the outer variables. It is hidden outside the outer function. Keeps related logic in one place.

## Slide 4 · Code walkthrough · 1:10–1:46

Let's look at the code. format_receipt takes a list of items and a tax rate. Inside it, line is a small helper that pads the name to eight characters and shows the price with two decimals. We build one line per item, add up the subtotal, and append a tax line. Finally, join puts the lines together with new lines, and the receipt prints in neat columns.

## Slide 5 · Run it: the output · 1:46–2:07

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Prices line up on the right with two decimals. Tax 1.35 is ten percent of the 13.50 subtotal.

## Slide 6 · Tips and good habits · 2:07–2:27

A quick tip: Nested helpers keep small pieces of logic close to where they are used. And a good habit to build: The inner function is only visible inside the outer function.

## Slide 7 · Remember this · 2:27–2:41

If you remember one thing from this lecture, make it this. A function can be defined inside another function.

## Slide 8 · Lab time · 2:41–3:35

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Greeting helper: Write greet_all(names) with an inner helper greet(name) that returns Hello, name! Print one greeting per name for Ana and Bob. Exercise 2, Use the outer unit: Write make_report(unit, values) with an inner fmt(v) that adds unit to v. Return the values joined with commas. Print make_report("kg", [5, 12, 7]). Exercise 3, Password checker: Write check(pw) with inner helpers has_digit() and long_enough() for 8+ characters. Print check() for each password, then show has_digit is private by catching NameError. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:35–3:58

Great work. In this lecture you learned to define a helper function inside another function, use the outer function's variables inside the helper and keep helpers private to the function that uses them. Next up: F-Strings. See you there.
