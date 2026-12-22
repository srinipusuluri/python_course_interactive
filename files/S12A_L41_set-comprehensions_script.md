# Lecture 41: Set Comprehensions

**Section 12A: Advanced Functions & Expressions**  ·  Video length 3:51  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 41: Set Comprehensions. When you only care about unique values, a set comprehension is perfect. It transforms your data and removes duplicates in the same step.

## Slide 2 · What you'll learn · 0:18–0:40

By the end of this lecture you'll be able to: build a set with curly braces and a for clause, remove duplicates while transforming values and sort a set to print it in a stable order.

## Slide 3 · The big idea · 0:40–1:04

A set comprehension works like a list comprehension but uses braces and keeps only unique values. Here are the key points. {expr for x in items} makes a set. Duplicates disappear automatically. Sets have no fixed order. Use sorted() for neat output.

## Slide 4 · Code walkthrough · 1:04–1:42

Let's look at the code. nums has positive and negative numbers. The set comprehension squares each one, and since minus one and one both give one, the duplicates collapse. We wrap it in sorted so the output comes out in order. Next, emails is a list of addresses. We split each one at the at sign and keep the part after it, the domain. gmail appears twice but is kept only once.

## Slide 5 · Run it: the output · 1:42–2:02

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Five numbers became just three unique squares. gmail.com shows once even though two emails use it.

## Slide 6 · Tips and good habits · 2:02–2:19

A quick tip: Great for removing duplicates while transforming values. And a good habit to build: {x*x for x in nums} creates a set, so duplicates disappear.

## Slide 7 · Remember this · 2:19–2:36

If you remember one thing from this lecture, make it this. A set comprehension works like a list comprehension but uses braces and keeps only unique values.

## Slide 8 · Lab time · 2:36–3:27

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Unique lengths: Use a set comprehension to collect the unique word lengths in words. Print them sorted. Exercise 2, Unique letters: Use a set comprehension with an if to collect every letter in text, skipping spaces. Print the letters sorted. Exercise 3, Common tags: Make a lowercase set of tags from a and from b with set comprehensions. Print the shared tags sorted, then the number of unique tags across both. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:27–3:51

Great work. In this lecture you learned to build a set with curly braces and a for clause, remove duplicates while transforming values and sort a set to print it in a stable order. Next up: Generator Expressions. See you there.
