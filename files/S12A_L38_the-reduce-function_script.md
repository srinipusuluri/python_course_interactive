# Lecture 38: The reduce() Function

**Section 12A: Advanced Functions & Expressions**  ·  Video length 3:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 38: The reduce() Function. Sometimes you need to boil a whole list down to one value. reduce does that by combining items two at a time until only one is left.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: import reduce from the functools module, combine a list into one value with reduce() and choose sum() or max() when a built-in already fits.

## Slide 3 · The big idea · 0:42–1:09

functools.reduce combines all items of an iterable into one value by applying a two-argument function again and again. Here are the key points. from functools import reduce. The function takes two arguments. reduce(f, [a, b, c]) is f(f(a, b), c). Prefer sum() and max() when they fit.

## Slide 4 · Code walkthrough · 1:09–1:39

Let's look at the code. First we import reduce from functools. nums holds one to five. The first reduce adds pairs again and again, giving fifteen. The second multiplies them, giving one hundred twenty, which is five factorial. The last one compares two words at a time and keeps the longer one, so python wins.

## Slide 5 · Run it: the output · 1:39–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The product 120 is 1 times 2 times 3 times 4 times 5. python won because it is the longest word.

## Slide 6 · Tips and good habits · 2:01–2:20

A quick tip: For sums and maximums, prefer built-ins sum() and max(); use reduce for custom combining. And a good habit to build: reduce(f, [a, b, c]) calculates f(f(a, b), c).

## Slide 7 · Remember this · 2:20–2:38

If you remember one thing from this lecture, make it this. functools.reduce combines all items of an iterable into one value by applying a two-argument function again and again.

## Slide 8 · Lab time · 2:38–3:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Multiply all: Use reduce with a lambda to multiply all the numbers in nums together. Print the result. Exercise 2, Largest number: Use reduce, not max(), to find the biggest number in nums. Print it as: Max: 42. Exercise 3, Start values: Use reduce with a start value of 0 to count all letters in words. Then use it to turn digits into the number 407 with acc * 10 + d. Print both. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:30–3:53

Great work. In this lecture you learned to import reduce from the functools module, combine a list into one value with reduce() and choose sum() or max() when a built-in already fits. Next up: Advanced List Comprehensions. See you there.
