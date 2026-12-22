# Lecture 40: Dictionary Comprehensions

**Section 12A: Advanced Functions & Expressions**  ·  Video length 3:51  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 40: Dictionary Comprehensions. Need a quick look-up table, like each word and its length? A dictionary comprehension builds a whole dictionary in one line.

## Slide 2 · What you'll learn · 0:17–0:39

By the end of this lecture you'll be able to: build a dict with key: value for item in iterable, filter dictionary entries with an if condition and swap keys and values to invert a dictionary.

## Slide 3 · The big idea · 0:39–1:04

A dictionary comprehension builds a dict from an iterable: {key: value for item in iterable}. Here are the key points. {key: value for item in items}. Loop pairs with dict.items(). Add if to keep some entries. {v: k for k, v in d.items()} inverts.

## Slide 4 · Code walkthrough · 1:04–1:41

Let's look at the code. The first comprehension maps each number to its square. The second maps each word to its length. Next, stock is a dictionary, so we loop over its items, getting each item and its quantity, and keep only those with a quantity above zero. Pear is left out. The last line swaps each key and value, so the letters become values and the numbers become keys.

## Slide 5 · Run it: the output · 1:41–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: pear is missing because its quantity was 0. After inverting, 1 and 2 became the keys.

## Slide 6 · Tips and good habits · 2:01–2:21

A quick tip: Use it to build look-up tables quickly, for example word -> length. And a good habit to build: {x: x*x for x in nums} maps every number to its square.

## Slide 7 · Remember this · 2:21–2:38

If you remember one thing from this lecture, make it this. A dictionary comprehension builds a dict from an iterable: {key: value for item in iterable}.

## Slide 8 · Lab time · 2:38–3:27

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Name lengths: Use a dictionary comprehension to map each name to its length. Print the dictionary. Exercise 2, Premium items: Build a new dictionary that keeps only items costing 5 or more, with their price doubled. Print it. Exercise 3, Group by letter: Map each first letter to a list of the words that start with it. Use a list comprehension inside a dictionary comprehension. Print it. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:27–3:51

Great work. In this lecture you learned to build a dict with key: value for item in iterable, filter dictionary entries with an if condition and swap keys and values to invert a dictionary. Next up: Set Comprehensions. See you there.
