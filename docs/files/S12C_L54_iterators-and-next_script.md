# Lecture 54: Iterators and next()

**Section 12C: Advanced Programming Concepts**  ·  Video length 4:05  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 54: Iterators and next(). Every for loop in Python runs on iterators. Once you see how iter and next work, you can build your own objects that loop just like lists.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: get values one by one with iter() and next(), handle the end of an iterator with StopIteration and build a custom iterator class with __next__.

## Slide 3 · The big idea · 0:42–1:11

An iterator is an object with __iter__ and __next__. iter() creates one from any iterable and next() fetches the next value until StopIteration is raised. Here are the key points. iter() turns an iterable into an iterator. next() returns the next value. StopIteration signals the end. A for loop calls next() for you.

## Slide 4 · Code walkthrough · 1:11–1:49

Let's look at the code. iter turns the list of three letters into an iterator, and three calls to next print a, b and c. A fourth call has nothing left, so it raises StopIteration, which we catch to print a message. The Countdown class is its own iterator. Its iter method returns self, and its next method lowers current and returns the old value, until it reaches zero and raises StopIteration.

## Slide 5 · Run it: the output · 1:49–2:07

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The fourth next() call printed No more items. list(Countdown(3)) gave [3, 2, 1].

## Slide 6 · Tips and good habits · 2:07–2:26

A quick tip: A for loop is just repeated next() calls hidden inside Python. And a good habit to build: Iterable = can produce an iterator; iterator = remembers its position.

## Slide 7 · Remember this · 2:26–2:40

If you remember one thing from this lecture, make it this. An iterator is an object with __iter__ and __next__.

## Slide 8 · Lab time · 2:40–3:41

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Step through a word: Make an iterator from word = "hey" and print each letter on its own line with next(). Then call next(it, "done") and print the default it returns. Exercise 2, Manual for loop: Loop over nums = [10, 20, 30] without a for loop: use iter(), next() and a try/except for StopIteration. Print each number, then Total: and the sum. Exercise 3, Custom step iterator: Write a class Steps(start, stop, step) that is its own iterator. Print list(Steps(0, 10, 3)). Then make s = Steps(1, 4, 1) and print list(s) twice. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:41–4:05

Great work. In this lecture you learned to get values one by one with iter() and next(), handle the end of an iterator with StopIteration and build a custom iterator class with __next__. Next up: Closures and nonlocal. See you there.
