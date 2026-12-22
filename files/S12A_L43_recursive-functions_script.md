# Lecture 43: Recursive Functions

**Section 12A: Advanced Functions & Expressions**  ·  Video length 4:01  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 43: Recursive Functions. Some problems are made of smaller copies of themselves. A recursive function solves them by calling itself until it reaches a simple case it can answer directly.

## Slide 2 · What you'll learn · 0:20–0:42

By the end of this lecture you'll be able to: write a function that calls itself on a smaller problem, add a base case so the recursion always stops and use recursion to walk through nested lists.

## Slide 3 · The big idea · 0:42–1:09

A recursive function calls itself on a smaller problem. It needs a base case that stops the recursion. Here are the key points. A function that calls itself. A base case stops the calls. Each call moves toward the base case. Depth limit is about 1000 calls.

## Slide 4 · Code walkthrough · 1:09–1:50

Let's look at the code. factorial returns one when n is one or less. That is the base case. Otherwise it multiplies n by the factorial of n minus one, so five gives one hundred twenty. sum_digits takes the last digit with modulo ten and adds the digit sum of the rest, giving twenty. flatten checks each item. If it is a list, it flattens that list too, so any depth of nesting becomes one flat list.

## Slide 5 · Run it: the output · 1:50–2:13

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 2468 gave 20 because 2 plus 4 plus 6 plus 8 is 20. flatten turned three levels of nesting into one list.

## Slide 6 · Tips and good habits · 2:13–2:35

A quick tip: Python limits recursion depth (about 1000 calls). Use loops for very deep problems. And a good habit to build: Every recursive function needs a base case and a step that moves toward it.

## Slide 7 · Remember this · 2:35–2:49

If you remember one thing from this lecture, make it this. A recursive function calls itself on a smaller problem.

## Slide 8 · Lab time · 2:49–3:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Countdown: Write a recursive countdown(n) that prints n down to 1 and then Liftoff! when n reaches 0. Call countdown(3). Exercise 2, Power function: Write a recursive power(base, exp) with the base case exp == 0 returning 1. Print power(2, 10) and power(3, 4). Exercise 3, Deep sum: Write a recursive deep_sum(items) that adds every number in nested, however deep the lists go. Print deep_sum(nested). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:37–4:01

Great work. In this lecture you learned to write a function that calls itself on a smaller problem, add a base case so the recursion always stops and use recursion to walk through nested lists. Next up: Nested Functions. See you there.
