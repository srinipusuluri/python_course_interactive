# Lecture 42: List Comprehension vs Generator

**Section 5: Interview Q&A: Intermediate**  ·  Video length 4:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 42: List Comprehension vs Generator. This question comes up in almost every Python interview, and the answer shows that you understand memory and lazy evaluation.

## Slide 2 · What you'll learn · 0:17–0:37

By the end of this lecture you'll be able to: explain how a list comprehension stores every value, use a generator expression to save memory and spot when a generator has been used up.

## Slide 3 · The big idea · 0:37–1:23

Here's the interview question: What is the difference between a list comprehension and a generator expression? The answer: a list comprehension builds the whole list in memory immediately. A generator expression is lazy. It produces one value at a time and uses very little memory, but you can consume it only once. The key points: square brackets build the whole list right away. Round brackets make values one at a time, on demand. A generator stays tiny, however big the data is. And a generator can be looped over only once.

## Slide 4 · Code walkthrough · 1:23–2:00

Let's look at the code. We import sys so we can measure the size of objects. Numbers is a range of one hundred thousand. As list is a list comprehension of every square, built right now. As gen is the same expression in round brackets, so it is a generator. We print whether the list is bigger than the generator. Then we sum the generator twice. The second sum finds nothing left.

## Slide 5 · Run it: the output · 2:00–2:21

Now let's run it. Here's what Python prints. First True, because the list is much bigger in memory. Then the sum of all the squares. And finally zero, because the first sum already used up the generator.

## Slide 6 · Tips and good habits · 2:21–2:53

A likely follow-up is when to choose each. Use a generator when you loop over the data only once, or pass it straight to sum, max or any. Use a list when you need indexing, reuse or the length. And to say it in one line: square brackets build everything now, and round brackets produce values on demand, and only once.

## Slide 7 · Remember this · 2:53–3:15

If you remember one thing from this lecture, make it this. A list comprehension builds the whole list in memory right away. A generator expression makes values lazily, uses very little memory, and can be used only once.

## Slide 8 · Lab time · 3:15–4:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Predict the second pass: Make a generator of the squares of the numbers zero to four. Print it as a list twice. Predict the output first: what does the second print show? Exercise 2, Sum without a list: Sum the squares of one to ten in two ways: once from a list comprehension, and once from a generator expression passed straight to sum. Print both totals, and whether they are equal. Exercise 3, See the laziness: Write a function called noisy that prints the word making and the number, then returns the number times ten. Build a generator that calls noisy for zero, one and two. Print created, then print next of the generator twice. Notice that nothing is made until next asks for it. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:30–4:53

Great work. In this lecture you learned to explain how a list comprehension stores every value, use a generator expression to save memory and spot when a generator has been used up. Next up: What Is a Decorator?. See you there.
