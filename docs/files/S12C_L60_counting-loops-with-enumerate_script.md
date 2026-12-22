# Lecture 60: Counting Loops with enumerate

**Section 12C: Advanced Programming Concepts**  ·  Video length 3:56  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 60: Counting Loops with enumerate. Loops often need both the position and the item. enumerate hands you both together, so you never juggle an index variable again.

## Slide 2 · What you'll learn · 0:19–0:41

By the end of this lecture you'll be able to: loop over items and positions with enumerate(), start counting from 1 with the start argument and find the position of the best value in a list.

## Slide 3 · The big idea · 0:41–1:06

enumerate() gives you a counter and the item together while looping, so you do not manage an index variable yourself. Here are the key points. enumerate() gives (index, item) pairs. start=1 gives human-friendly numbers. Replaces range(len(items)) loops. Works with max(), list() and dict().

## Slide 4 · Code walkthrough · 1:06–1:44

Let's look at the code. The tasks list has three steps. enumerate with start equal to one hands each loop a number and a task, so the list prints as one, two, three. Next, enumerate turns the scores into index and score pairs. max compares the pairs by their second item, the score, and picks the pair for ninety five. Taking item zero of that pair gives its index, which is one.

## Slide 5 · Run it: the output · 1:44–2:03

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Numbering started at 1 because of start=1. The best score, 95, sits at index 1.

## Slide 6 · Tips and good habits · 2:03–2:19

A quick tip: Use start=1 when you want human-friendly numbering. And a good habit to build: for i, item in enumerate(items) replaces range(len(items)).

## Slide 7 · Remember this · 2:19–2:38

If you remember one thing from this lecture, make it this. enumerate() gives you a counter and the item together while looping, so you do not manage an index variable yourself.

## Slide 8 · Lab time · 2:38–3:31

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Numbered menu: Loop over menu with enumerate starting at 1 and print each line as "1) Pizza", "2) Pasta" and so on. Exercise 2, Find hot days: Use enumerate in a list comprehension to collect the indexes where temps is over 100. Print the list, then print how many there are. Exercise 3, Index lookup: Build a dict that maps each word in words to its index with enumerate and print it. Then print list(enumerate(words, start=10)). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:31–3:56

Great work. In this lecture you learned to loop over items and positions with enumerate(), start counting from 1 with the start argument and find the position of the best value in a list. Next up: Pairing Data with zip. See you there.
