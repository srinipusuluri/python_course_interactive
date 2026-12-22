# Lecture 39: Advanced List Comprehensions

**Section 12A: Advanced Functions & Expressions**  ·  Video length 4:20  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 39: Advanced List Comprehensions. You met list comprehensions in the Basics course. Now we push them further with filters, if else choices and nested loops, all in one readable line.

## Slide 2 · What you'll learn · 0:20–0:43

By the end of this lecture you'll be able to: filter items with an if at the end of a comprehension, choose between two values with if else in the expression and build lists from nested loops in one comprehension.

## Slide 3 · The big idea · 0:43–1:14

A list comprehension builds a list in one readable line: [expression for item in iterable if condition]. Here are the key points. Filter: [x for x in nums if test]. Choose: [a if test else b for x in nums]. Nested: for row in grid for x in row. Too long? Use a normal for loop.

## Slide 4 · Code walkthrough · 1:14–1:50

Let's look at the code. nums holds one to six. The first comprehension squares every number. The second adds an if at the end, so only the even numbers are kept. The third puts if and else before the for, so every number stays but becomes the word even or odd. Notice the different positions. Finally, a comprehension cleans messy names by stripping spaces and fixing the case.

## Slide 5 · Run it: the output · 1:50–2:12

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The filter kept only 2, 4 and 6 from the list. if else labelled all four numbers instead of dropping any.

## Slide 6 · Tips and good habits · 2:12–2:37

A quick tip: Keep it to one loop and one condition. If it gets long, use a normal for loop. And a good habit to build: [x*x for x in nums] is a compact form of a loop that appends to a list.

## Slide 7 · Remember this · 2:37–2:55

If you remember one thing from this lecture, make it this. A list comprehension builds a list in one readable line: [expression for item in iterable if condition].

## Slide 8 · Lab time · 2:55–3:54

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Pass or fail: Use if else inside a list comprehension to turn each score into "pass" when it is 50 or more, and "fail" otherwise. Print the list. Exercise 2, Flatten a grid: Use one comprehension with two for clauses to flatten grid into a single list, keeping only the odd numbers. Print it. Exercise 3, Pairs and labels: Build pairs: every (x, y) with x and y from 1 to 4 where x < y. Print it. Then print a list labelling each pair's sum "even" or "odd". Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:54–4:20

Great work. In this lecture you learned to filter items with an if at the end of a comprehension, choose between two values with if else in the expression and build lists from nested loops in one comprehension. Next up: Dictionary Comprehensions. See you there.
