# Lecture 20: Tuples

**Section 5: Data Structures**  ·  Video length 3:18  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:16

Welcome to lecture 20: Tuples. Some groups of values should never change, like a point on a map. That's a job for a tuple.

## Slide 2 · What you'll learn · 0:16–0:33

By the end of this lecture you'll be able to: create a tuple with parentheses, read items by index and get the length and know why tuples can't be changed.

## Slide 3 · The big idea · 0:33–1:03

A tuple is an ordered, immutable collection. It is useful for a fixed group of values that should not be changed after creation. Tuples commonly use parentheses. Here are the key points. Tuples are ordered, like lists. They are immutable: no changes after creation. A one-item tuple needs a comma: (5,). Great for fixed records like (x, y).

## Slide 4 · Code walkthrough · 1:03–1:24

Let's look at the code. point is a tuple holding 10 and 20. We print the whole tuple, then the first item with index 0. len tells us how many items the tuple holds.

## Slide 5 · Run it: the output · 1:24–1:40

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Tuples print with parentheses. Indexing works just like a list.

## Slide 6 · Tips and good habits · 1:40–1:57

A quick tip: A one-item tuple needs a trailing comma: (5,). And a good habit to build: Choose a tuple when the grouped values represent a fixed record.

## Slide 7 · Remember this · 1:57–2:11

If you remember one thing from this lecture, make it this. A tuple is an ordered collection that cannot be changed in place.

## Slide 8 · Lab time · 2:11–2:59

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, RGB color: Store the color (255, 128, 0) in a tuple called orange. Print the red, green and blue values on separate lines. Exercise 2, Unpacking: Unpack the tuple ("Maya", 16, "Dallas") into name, age and city, then print an f-string: Maya, 16, from Dallas. Exercise 3, One-item tuple: Print the type of (5) and of (5,). Notice which one is really a tuple. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 2:59–3:18

Great work. In this lecture you learned to create a tuple with parentheses, read items by index and get the length and know why tuples can't be changed. Next up: Sets. See you there.
