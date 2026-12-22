# Lecture 77: Write Pythonic Loops

**Section 8: Python Best Practices**  ·  Video length 4:42  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 77: Write Pythonic Loops. Loops are everywhere in Python, and the way you write them shows your experience. Python's built-in helpers make loops shorter, clearer and less error prone.

## Slide 2 · What you'll learn · 0:19–0:37

By the end of this lecture you'll be able to: use enumerate when you need a position, walk two lists together with zip and build lists and dicts with comprehensions.

## Slide 3 · The big idea · 0:37–1:20

Here's the idea. Use enumerate when you need an index, zip to walk two lists together, comprehensions for simple transformations, and generators for large data. Avoid range of len and manual counters when a built in already does the job. The key points: enumerate gives you the position without range of len. Zip walks lists side by side. Comprehensions build a list or a dictionary in one line. And a generator expression produces values one at a time, so it uses almost no memory.

## Slide 4 · Code walkthrough · 1:20–2:00

Let's look at the code. We have three names and three scores. The first loop uses enumerate, starting at one, so we get a position and a name with no counter. The second loop uses zip to pair each name with its score. A list comprehension keeps the names scoring eighty or more. A dictionary comprehension builds a lookup from name to score. Finally, sum with a generator expression adds the squared scores without a temporary list.

## Slide 5 · Run it: the output · 2:00–2:26

Now let's run it. Here's what Python prints. First the numbered names, starting at one. Then each name with its score. Only Asha and Ben passed, because Chen scored seventy nine. Then the lookup dictionary, and finally the sum of squares, twenty two thousand four hundred forty nine.

## Slide 6 · Tips and good habits · 2:26–2:59

A tool tip: if a comprehension needs more than one loop and one condition, use a normal for loop instead. A clear loop beats a clever one liner. In practice, a generator expression, like the sum of x times x for each x in the data, produces values one at a time, so it uses almost no memory, even for huge data.

## Slide 7 · Remember this · 2:59–3:15

If you remember one thing from this lecture, make it this. Use enumerate, zip, comprehensions and generator expressions, instead of index counters and range of len.

## Slide 8 · Lab time · 3:15–4:20

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Number the list: Use enumerate, starting at one, to print each fruit with its number, like one dot apple, two dot banana, and so on. Do not use range of len. Exercise 2, Walk two lists together: Use zip to print each city with its temperature. Then use a list comprehension with zip to collect the cities at thirty degrees or more, and print them. Exercise 3, Comprehension and generator: Build a dictionary comprehension that maps each word to its length, and print it. Then use a generator expression with sum to add the squares of the even numbers from one to one hundred. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:20–4:42

Great work. In this lecture you learned to use enumerate when you need a position, walk two lists together with zip and build lists and dicts with comprehensions. Next up: Use Dataclasses for Data Containers. See you there.
