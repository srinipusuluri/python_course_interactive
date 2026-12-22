# Lecture 42: Generator Expressions

**Section 12A: Advanced Functions & Expressions**  ·  Video length 4:00  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 42: Generator Expressions. What if you need a million values but not all at once? A generator expression makes them one at a time, which saves a lot of memory.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: write a generator expression with parentheses, pull values one at a time with next() and feed generators into sum(), max() and any().

## Slide 3 · The big idea · 0:40–1:12

A generator expression looks like a list comprehension with parentheses. It produces values one at a time instead of storing them all in memory. Here are the key points. (x * x for x in items) is lazy. next() asks for the next value. sum(x for x in items) needs no list. A generator can be used only once.

## Slide 4 · Code walkthrough · 1:12–1:48

Let's look at the code. squares uses parentheses, so it is a generator, not a list, and its type name prints as generator. Each call to next asks for one more value, giving one and then four. Next, sum adds the squares of a million numbers without ever building a million item list. Finally, any stops as soon as it finds a number above nine hundred ninety thousand.

## Slide 5 · Run it: the output · 1:48–2:10

Now let's run it. Here's what Python prints. Take a look at the output, and notice: next() gave 1 then 4, one value per call. The total of a million squares printed without a big list.

## Slide 6 · Tips and good habits · 2:10–2:30

A quick tip: Pass it straight into sum(), max() or any() to avoid building a big list. And a good habit to build: Generators are lazy: values are calculated only when requested.

## Slide 7 · Remember this · 2:30–2:45

If you remember one thing from this lecture, make it this. A generator expression looks like a list comprehension with parentheses.

## Slide 8 · Lab time · 2:45–3:38

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Sum of evens: Use sum() with a generator expression to add all even numbers from 1 to 100. Print the total. Exercise 2, Word checks: Use max() with a generator to print the length of the longest word. Then use any() with a generator to print whether any word starts with "g". Exercise 3, Used up once: Print next(gen), then list(gen), then list(gen) again to show that a generator is used up after one pass. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:38–4:00

Great work. In this lecture you learned to write a generator expression with parentheses, pull values one at a time with next() and feed generators into sum(), max() and any(). Next up: Recursive Functions. See you there.
