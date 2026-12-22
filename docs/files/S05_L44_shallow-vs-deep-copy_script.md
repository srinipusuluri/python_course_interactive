# Lecture 44: Shallow vs Deep Copy

**Section 5: Interview Q&A: Intermediate**  ·  Video length 4:57  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 44: Shallow vs Deep Copy. Copy bugs are sneaky: you change one list and another one changes too. Knowing shallow versus deep copy helps you avoid them and answer this classic question.

## Slide 2 · What you'll learn · 0:20–0:38

By the end of this lecture you'll be able to: explain what a shallow copy shares, make a fully independent copy with deepcopy and predict which copy changes with nested lists.

## Slide 3 · The big idea · 0:38–1:25

Here's the interview question: What is the difference between a shallow copy and a deep copy? The answer: a shallow copy creates a new outer container, but reuses the same inner objects. A deep copy recursively copies everything, so the result is fully independent. The difference matters for nested mutable data, such as a list of lists. The key points: a shallow copy makes only a new outer container. The inner objects are shared. A deep copy copies all the way down. And this matters whenever your data is nested and can change.

## Slide 4 · Code walkthrough · 1:25–2:00

Let's look at the code. We import the copy module. Original is a list holding two inner lists. Shallow is made with copy dot copy, and deep is made with copy dot deepcopy. Then we append ninety nine to the first inner list of the original. Finally we print the first inner list of the shallow copy and of the deep copy, to see which one changed.

## Slide 5 · Run it: the output · 2:00–2:23

Now let's run it. Here's what Python prints. The shallow copy shows one, two, ninety nine, because it shares the same inner list as the original. The deep copy still shows one, two, because it has its own copy of everything.

## Slide 6 · Tips and good habits · 2:23–2:51

A likely follow-up is which tools make which kind of copy. Copy dot copy, the list copy method, and slicing are all shallow. Only copy dot deepcopy copies the nested objects too. And to say it in one line: a shallow copy shares the inner objects, and a deep copy copies them too.

## Slide 7 · Remember this · 2:51–3:11

If you remember one thing from this lecture, make it this. A shallow copy makes a new outer container, but shares the inner objects. Use copy dot deepcopy when nested data must be fully independent.

## Slide 8 · Lab time · 3:11–4:35

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Shared or not?: Start with a grid of two inner lists of zeros. Make copy a with the list copy method. Set the first item of the first row of the grid to five, then print copy a. Predict first: does the copy change? Exercise 2, Check identity with is: For a list of two small inner lists called data, make s with copy dot copy and d with copy dot deepcopy. On one line, print whether s is data, whether the first inner list of s is the one in data, and the same for d. Predict each first. Exercise 3, Independent settings: Start with a defaults dictionary whose tags list holds the letter a. Make user as a deep copy of defaults, and append the letter b to the user's tags. Print defaults and then user, to show that the defaults stayed the same. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:35–4:57

Great work. In this lecture you learned to explain what a shallow copy shares, make a fully independent copy with deepcopy and predict which copy changes with nested lists. Next up: Iterable, Iterator and Generator. See you there.
