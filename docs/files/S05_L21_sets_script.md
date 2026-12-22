# Lecture 21: Sets

**Section 5: Data Structures**  ·  Video length 3:21  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:14

Welcome to lecture 21: Sets. Need to remove duplicates or compare two groups? Sets do that in a single step.

## Slide 2 · What you'll learn · 0:14–0:30

By the end of this lecture you'll be able to: create a set and see duplicates disappear, add items with add() and use & for common items.

## Slide 3 · The big idea · 0:30–0:59

A set is an unordered collection of unique values. Adding a duplicate does not create another copy. Sets support union, intersection and difference operations. Here are the key points. Sets keep only unique values. They have no fixed order. set() is an empty set; {} is a dict. & common, | combined, - difference.

## Slide 4 · Code walkthrough · 0:59–1:26

Let's look at the code. colors lists red twice, but a set keeps just one copy. Sets have no order, so we use sorted to print them in a predictable way. add puts yellow into the set. The ampersand finds the items that two sets share.

## Slide 5 · Run it: the output · 1:26–1:44

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The duplicate red is gone. {1, 2, 3} & {2, 3, 4} gives {2, 3}.

## Slide 6 · Tips and good habits · 1:44–2:01

A quick tip: An empty set is set(), because {} creates an empty dictionary. And a good habit to build: Use sets to remove duplicates or compare membership efficiently.

## Slide 7 · Remember this · 2:01–2:14

If you remember one thing from this lecture, make it this. A set is useful for uniqueness and mathematical set operations.

## Slide 8 · Lab time · 2:14–3:03

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Remove duplicates: Turn [3, 1, 3, 2, 1] into a set and print it as a sorted list. Exercise 2, Shared friends: Given a = {"Ana", "Ben", "Cy"} and b = {"Ben", "Cy", "Dee"}, print the shared names sorted, then everyone sorted. Exercise 3, Membership check: Make a set of allowed users {"admin", "srini"}. Print whether "guest" is in it and whether "srini" is in it. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:03–3:21

Great work. In this lecture you learned to create a set and see duplicates disappear, add items with add() and use & for common items. Next up: Dictionaries. See you there.
