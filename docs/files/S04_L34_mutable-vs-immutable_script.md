# Lecture 34: Mutable vs Immutable

**Section 4: Interview Q&A: Basics**  ·  Video length 4:49  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 34: Mutable vs Immutable. Many Python bugs come from not knowing whether a value can change in place. This interview answer will also make you a safer programmer.

## Slide 2 · What you'll learn · 0:18–0:38

By the end of this lecture you'll be able to: name common mutable and immutable types, predict what happens when two names share a list and explain how functions can change a caller's list.

## Slide 3 · The big idea · 0:38–1:18

Here's the interview question: what are mutable and immutable types? Give examples. Mutable objects can be changed in place, like lists, dictionaries and sets. Immutable objects cannot, like ints, floats, strings, tuples, frozensets and booleans. The key points: lists, dictionaries and sets change in place. Numbers, strings and tuples are immutable. Changing an immutable value really creates a new object. And when you pass a mutable object to a function, the function can change it for the caller.

## Slide 4 · Code walkthrough · 1:18–1:58

Let's look at the code. First, a is the string hi, and b points to the same string. Adding an exclamation mark to b creates a new string, so a stays hi. Next, x is a list and y equals x, so both names point to one list. Appending three through y changes x too, and x is y prints True. Finally, the add item function appends to the list it receives, so the caller's data list changes.

## Slide 5 · Run it: the output · 1:58–2:23

Now let's run it. Here's what Python prints. First hi, then hi with an exclamation mark, so the original string did not change. Then the same list twice, and True, because x and y are one object. Last, the function added new to our list.

## Slide 6 · Tips and good habits · 2:23–2:52

A likely follow up: why does b equals a on a list make both names change together? Because both names point to the same list. Use the copy method when you need a separate one. And in one line: mutable objects change in place, while changing an immutable object always gives you a new object.

## Slide 7 · Remember this · 2:52–3:13

If you remember one thing from this lecture, make it this. Mutable objects, like lists, dictionaries and sets, change in place. Immutable objects, like ints, strings and tuples, never change. Every change makes a new object.

## Slide 8 · Lab time · 3:13–4:26

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Strings make new objects: Set s to the string cat, and set t equal to s. Then add the letter s to t. Predict the values of s and t, then print them on one line. Exercise 2, Alias or copy?: Make a list a with one and two. Set b equal to a, and c to a copy of a. Append three through b, then print a and c. Which one changed? Exercise 3, What can a function change?: Write a function called bump that adds one to n and appends n to a list of items. Call it with a count of zero and an empty log list. Print the count and the log to see which one changed. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:26–4:49

Great work. In this lecture you learned to name common mutable and immutable types, predict what happens when two names share a list and explain how functions can change a caller's list. Next up: Double Equals vs Is. See you there.
