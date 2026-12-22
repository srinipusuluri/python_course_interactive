# Lecture 76: Avoid Mutable Default Arguments

**Section 8: Python Best Practices**  ·  Video length 5:03  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 76: Avoid Mutable Default Arguments. This is one of the most common Python bugs and a favorite interview question. A default list that looks fresh on every call is actually shared by all of them.

## Slide 2 · What you'll learn · 0:22–0:43

By the end of this lecture you'll be able to: explain why a default list is shared between calls, fix the bug with None and a fresh object inside and recognize which default values are safe.

## Slide 3 · The big idea · 0:43–1:30

Here's the idea. Never use a list, a dictionary or a set as a default argument value. Python creates the default once, when the function is defined, not each time you call it. So every call that uses the default shares the very same object, and changes pile up. The fix is to use None as the default and create a new object inside the function. The key points: defaults are made once. Mutable defaults are shared. Use None and build the object inside. And immutable values like numbers and strings are safe.

## Slide 4 · Code walkthrough · 1:30–2:08

Let's look at the code. The bad version, add task bad, uses an empty list as the default for tasks. The first call adds write. The second call adds test, but the same list is reused, so write is still there. The good version, add task, defaults tasks to None. If tasks is None, it creates a fresh empty list on every call, then appends the task. Now each call gets its own list.

## Slide 5 · Run it: the output · 2:08–2:33

Now let's run it. Here's what Python prints. The first bad call gives a list with write. The second bad call surprises us: it shows write and test, because the list was shared. The good version gives write, then just test, a fresh list each time.

## Slide 6 · Tips and good habits · 2:33–3:03

A tool tip: this bug is a favorite interview question. Be ready to explain that default values are evaluated once, when the function is defined, and to show the None fix. In practice, immutable defaults such as numbers, strings, tuples and None are safe, because they cannot change in place. Linters like ruff can warn you automatically.

## Slide 7 · Remember this · 3:03–3:22

If you remember one thing from this lecture, make it this. Default values are created only once. So use None as the default, and then create the list or dictionary inside the function.

## Slide 8 · Lab time · 3:22–4:40

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Predict the shared list: The starter has a function called add item bad that uses an empty list as its default. Predict the output, then print the result of adding a, then b, then c. Exercise 2, Fix it with None: Write a function called add item that uses None as the default and makes a new list when items is None. Print the result of adding a, then b, and then c to a list you pass in that already holds x. Exercise 3, The same trap with dicts: Write a function called tally that adds one to the count for a word and returns the counts dictionary, using None as the default. Print tally of hi twice. Then call it twice with a shared dictionary you create, and print that dictionary. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:40–5:03

Great work. In this lecture you learned to explain why a default list is shared between calls, fix the bug with None and a fresh object inside and recognize which default values are safe. Next up: Write Pythonic Loops. See you there.
