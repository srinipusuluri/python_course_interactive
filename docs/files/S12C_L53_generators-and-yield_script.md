# Lecture 53: Generators and yield

**Section 12C: Advanced Programming Concepts**  ·  Video length 4:07  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 53: Generators and yield. A list holds every value in memory at once. A generator makes values one at a time, so you can work with huge or even endless sequences.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: create a generator function with yield, consume generators with for, next() and list() and take the first values of an endless generator.

## Slide 3 · The big idea · 0:41–1:15

A function that uses yield becomes a generator. It pauses at each yield and continues from there on the next request, so it can produce huge or endless sequences with little memory. Here are the key points. yield makes a function a generator. It pauses and resumes at each yield. islice() takes the first n values. Generators save memory on big data.

## Slide 4 · Code walkthrough · 1:15–1:52

Let's look at the code. countdown yields n, then lowers it, until n reaches zero, and list collects five, four, three, two, one. fibonacci never stops, because its loop runs forever. islice from itertools takes just the first ten values, so the program still finishes. read_in_batches walks through a list in steps of size and yields one slice at a time, which is how you process big data in chunks.

## Slide 5 · Run it: the output · 1:52–2:13

Now let's run it. Here's what Python prints. Take a look at the output, and notice: countdown(5) gave five values, from 5 down to 1. The last batch [5] is shorter than the size 2.

## Slide 6 · Tips and good habits · 2:13–2:33

A quick tip: Generators can be used in for loops, with next(), or passed to list(). And a good habit to build: yield produces a value and remembers where the function stopped.

## Slide 7 · Remember this · 2:33–2:47

If you remember one thing from this lecture, make it this. A function that uses yield becomes a generator.

## Slide 8 · Lab time · 2:47–3:44

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Even numbers: Write a generator evens(limit) that yields even numbers from 0 to limit. Print list(evens(10)), then make evens(4) and print its first two values with next(). Exercise 2, Running total: Given prices = [3, 5, 2, 10], write a generator running_total(items) that yields the total so far after each item. Print the list it produces. Exercise 3, Endless IDs: Write an endless generator ids(prefix) that yields IDs like USR-001, USR-002 and so on. Use islice to print a list of the first 3 IDs. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:44–4:07

Great work. In this lecture you learned to create a generator function with yield, consume generators with for, next() and list() and take the first values of an endless generator. Next up: Iterators and next(). See you there.
