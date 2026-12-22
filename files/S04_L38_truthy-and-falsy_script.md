# Lecture 38: Truthy and Falsy Values

**Section 4: Interview Q&A: Basics**  ·  Video length 4:45  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 38: Truthy and Falsy Values. Every Python object can be used in an if statement. Knowing which values count as false lets you write shorter code, and avoid a common bug.

## Slide 2 · What you'll learn · 0:20–0:39

By the end of this lecture you'll be able to: list the falsy values in Python, use or to supply a default value and avoid the bug where zero counts as false.

## Slide 3 · The big idea · 0:39–1:23

Here's the interview question: what are truthy and falsy values in Python? Every object has a truth value. Falsy values are False, None, zero, zero point zero, and empty strings or empty containers, like an empty list, dictionary, set or tuple. Almost everything else is truthy. That is why you can write if items, instead of checking the length. The key points: zero, None and empty things are falsy. Almost everything else is truthy. You can test a list directly. And or returns the first truthy value.

## Slide 4 · Code walkthrough · 1:23–1:57

Let's look at the code. The loop goes through eight values: zero, one, an empty string, the letter a, an empty list, a list holding zero, None, and zero point zero. For each one it prints the value with repr, then what bool gives. At the end, name is an empty string, so name or Guest returns Guest, because or gives back the first truthy value.

## Slide 5 · Run it: the output · 1:57–2:20

Now let's run it. Here's what Python prints. Zero, the empty string, the empty list, None and zero point zero are all False. One, the letter a, and the list holding zero are True. Then Guest, because the name was empty.

## Slide 6 · Tips and good habits · 2:20–2:50

A smart point to add: watch out for zero being falsy. If count is zero, then if count is False, which may not be what you want. When zero is a valid value, test if count is not None instead. And in one line: zero, None and empty things are falsy, and almost everything else is truthy.

## Slide 7 · Remember this · 2:50–3:12

If you remember one thing from this lecture, make it this. Every object has a truth value. False, None, zero and empty containers are falsy, and almost everything else is truthy. And be careful, zero is falsy too.

## Slide 8 · Lab time · 3:12–4:23

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Predict the truth value: For each value in the list, zero point zero, the string zero, an empty list, a string with one space, and an empty dictionary, predict True or False. Then print the repr of the value and its bool on one line. Exercise 2, Defaults with or: Loop over a list of names, an empty string and Sam. Print each name, or Guest when the name is empty, using the or operator. Exercise 3, The zero pitfall: Write a function called describe that returns unknown if the count is None, and otherwise the count followed by the word items. Test None, zero and three. A plain if count would wrongly treat zero as unknown. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:23–4:45

Great work. In this lecture you learned to list the falsy values in Python, use or to supply a default value and avoid the bug where zero counts as false. Next up: Are Strings Mutable?. See you there.
