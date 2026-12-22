# Lecture 27: List Comprehensions

**Section 6: Strings & Collections**  ·  Video length 3:35  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:15

Welcome to lecture 27: List Comprehensions. Let's finish Python Basics with a shortcut that experienced Python developers use every day: the list comprehension.

## Slide 2 · What you'll learn · 0:15–0:32

By the end of this lecture you'll be able to: build a new list in one line, transform each item with an expression and filter items with an if.

## Slide 3 · The big idea · 0:32–0:59

A list comprehension builds a new list from an iterable in a compact expression. It can include a transformation and an optional condition. Here are the key points. [expression for item in iterable]. Add if condition to filter. Same result as a for loop with append(). Keep them short and readable.

## Slide 4 · Code walkthrough · 0:59–1:28

Let's look at the code. numbers holds 1 to 5. The first comprehension takes each n and makes n times n, giving the squares. The second keeps only the numbers where n mod 2 is 0, so just the even ones. We print both new lists. The original list is unchanged.

## Slide 5 · Run it: the output · 1:28–1:44

Now let's run it. Here's what Python prints. Take a look at the output, and notice: squares: every item transformed. evens: only items that passed the if.

## Slide 6 · Tips and good habits · 1:44–2:05

A quick tip: Start with a normal for loop first; use a comprehension when it improves readability. And a good habit to build: Comprehensions are powerful, but avoid making them so complex that they become hard to read.

## Slide 7 · Remember this · 2:05–2:18

If you remember one thing from this lecture, make it this. A comprehension is a concise way to create a collection.

## Slide 8 · Lab time · 2:18–3:07

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Double it: Use a comprehension to double every number in [1, 2, 3, 4] and print the new list. Exercise 2, Short words: From ["sky", "python", "is", "fun"], keep words with 3 letters or fewer, in upper case. Exercise 3, Loop to comprehension: Rewrite this loop as one comprehension: result = []; for i in range(1, 6): if i % 2: result.append(i * 10). Print result. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:07–3:35

Great work. In this lecture you learned to build a new list in one line, transform each item with an expression and filter items with an if. That completes Python Basics. Well done for sticking with it. Keep practicing with the labs, and I'll see you in the next part of the course.
