# Lecture 35: Lambda Functions

**Section 12A: Advanced Functions & Expressions**  ·  Video length 4:04  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 35: Lambda Functions. Sometimes you need a tiny function just once, like a rule for sorting. A lambda lets you write it in a single line, right where you use it.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: write small one-line functions with lambda, use a lambda as the key for sorted() and decide when def is a better choice than lambda.

## Slide 3 · The big idea · 0:42–1:12

A lambda is a small anonymous function written on one line: lambda arguments: expression. It is handy for short throw-away logic such as a sort key. Here are the key points. lambda x: x * 2 is a whole function. No return keyword needed. Great as a key for sorted(). Use def for longer logic.

## Slide 4 · Code walkthrough · 1:12–1:49

Let's look at the code. double is a lambda that takes x and gives back x times two, so double of five prints ten. Next, products is a list of name and price pairs. sorted uses a lambda as its key, which picks out the price, the item at position one. reverse equals True puts the most expensive item first, so the first one is the bag at thirty.

## Slide 5 · Run it: the output · 1:49–2:10

Now let's run it. Here's what Python prints. Take a look at the output, and notice: double(5) printed 10, just like a def function. The bag comes first because reverse=True sorts high to low.

## Slide 6 · Tips and good habits · 2:10–2:34

A quick tip: Use def when the logic needs more than one expression or a name for documentation. And a good habit to build: lambda x: x * 2 returns the value of its expression automatically; no return keyword is needed.

## Slide 7 · Remember this · 2:34–2:51

If you remember one thing from this lecture, make it this. A lambda is a small anonymous function written on one line: lambda arguments: expression.

## Slide 8 · Lab time · 2:51–3:41

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Triple it: Write a lambda named triple that multiplies a number by 3. Print triple(7). Exercise 2, Sort by length: Sort words from shortest to longest using sorted() with a lambda key, and print the result. Exercise 3, Two-key sort: Sort students by score from high to low, and by name A to Z when scores tie. Use a lambda that returns a tuple. Print each as: name score. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:41–4:04

Great work. In this lecture you learned to write small one-line functions with lambda, use a lambda as the key for sorted() and decide when def is a better choice than lambda. Next up: The map() Function. See you there.
