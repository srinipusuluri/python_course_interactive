# Lecture 33: List vs Tuple

**Section 4: Interview Q&A: Basics**  ·  Video length 4:57  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 33: List vs Tuple. List versus tuple is one of the first questions interviewers ask. A strong answer goes beyond changeable and fixed, so let's build one.

## Slide 2 · What you'll learn · 0:18–0:40

By the end of this lecture you'll be able to: explain why a list is mutable and a tuple is not, use a tuple as a dictionary key and choose a list or a tuple for a given job.

## Slide 3 · The big idea · 0:40–1:26

Here's the interview question: what is the difference between a list and a tuple? A list is mutable, so you can add, remove and change items. A tuple is immutable. Because tuples are immutable, and hashable when their items are, they can be dictionary keys or set members. They are also slightly lighter and safer for fixed data. The key points: a list can change in place. A tuple cannot change after it is made. Tuples can be dictionary keys. And use a list for changing data, a tuple for fixed records.

## Slide 4 · Code walkthrough · 1:26–2:06

Let's look at the code. We start with a list of three and four, append five, and print it. Then we make a tuple called point and try to change its first item. That raises a TypeError, which we catch and print. Next, a dictionary uses a tuple of latitude and longitude as its key, and we look up Dallas. Finally, we try to use a list as a key, which fails, because a list is not hashable.

## Slide 5 · Run it: the output · 2:06–2:27

Now let's run it. Here's what Python prints. The list grew to three, four, five. The tuple refused the change with an error. The tuple key found Dallas. And the list key failed, because lists are unhashable.

## Slide 6 · Tips and good habits · 2:27–2:57

A likely follow up: when would you choose each one? Use a list for a collection that changes, like a shopping cart, and a tuple for a fixed record, like coordinates. And to say it in one line: a list is changeable, and a tuple is fixed and hashable, so it can be a dictionary key.

## Slide 7 · Remember this · 2:57–3:19

If you remember one thing from this lecture, make it this. A list is mutable, so you can add, remove and change items. A tuple is immutable and hashable, so it can be a dictionary key or a set member.

## Slide 8 · Lab time · 3:19–4:32

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Change a list, not a tuple: Make a list of colors, red and green, and change the first item to blue. Then try the same change on a tuple, inside a try and except for TypeError, and print tuple is fixed. Exercise 2, Tuples as dictionary keys: Build a dictionary that maps grid points to names. The point zero, zero is home, and the point two, three is school. Print the name at two, three, and whether one, one is a key. Exercise 3, Test hashability: Write a function called can be key that returns True if hashing the object works, and False if it raises a TypeError. Test it on a tuple, a list, and a tuple that holds a list. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:32–4:57

Great work. In this lecture you learned to explain why a list is mutable and a tuple is not, use a tuple as a dictionary key and choose a list or a tuple for a given job. Next up: Mutable vs Immutable. See you there.
