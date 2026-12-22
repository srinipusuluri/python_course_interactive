# Lecture 37: The filter() Function

**Section 12A: Advanced Functions & Expressions**  ·  Video length 3:50  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 37: The filter() Function. Often you only want some of your data, like passing scores or valid names. filter keeps the items that pass a test and quietly drops the rest.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: keep matching items with filter() and a test, remove empty values with filter(None, items) and tell the difference between filter() and map().

## Slide 3 · The big idea · 0:41–1:05

filter(function, iterable) keeps only the items for which the function returns True. The result is a lazy iterator. Here are the key points. filter(function, iterable). Keeps items where the test is True. filter(None, x) drops falsy values. Items are kept, never changed.

## Slide 4 · Code walkthrough · 1:05–1:40

Let's look at the code. scores has five numbers. filter runs a lambda on each score and keeps it only when it is fifty or more, so list gives us eighty two, sixty seven and ninety one. Next, raw has names mixed with an empty string and None. Passing None as the function tells filter to drop every falsy value, leaving just the real names.

## Slide 5 · Run it: the output · 1:40–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 45 and 30 were dropped because they are below 50. The empty string and None vanished from the list.

## Slide 6 · Tips and good habits · 2:01–2:19

A quick tip: filter(None, items) removes every falsy value such as 0, '' and None. And a good habit to build: filter keeps items; it never changes them.

## Slide 7 · Remember this · 2:19–2:35

If you remember one thing from this lecture, make it this. filter(function, iterable) keeps only the items for which the function returns True.

## Slide 8 · Lab time · 2:35–3:27

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Odd numbers only: Use filter with a lambda to keep only the odd numbers in nums. Print them as a list. Exercise 2, Short words: Use filter to keep only the words with 4 letters or fewer. Print the list. Exercise 3, Filter then map: Keep only orders of 100 or more with filter, then use map to take 10 percent off each with o * 9 // 10. Print the final list. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:27–3:50

Great work. In this lecture you learned to keep matching items with filter() and a test, remove empty values with filter(None, items) and tell the difference between filter() and map(). Next up: The reduce() Function. See you there.
