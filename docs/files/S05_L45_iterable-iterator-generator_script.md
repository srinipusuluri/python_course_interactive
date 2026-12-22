# Lecture 45: Iterable, Iterator and Generator

**Section 5: Interview Q&A: Intermediate**  ·  Video length 4:52  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 45: Iterable, Iterator and Generator. Every for loop in Python uses iterators behind the scenes, so explaining these three words clearly shows an interviewer you really know the language.

## Slide 2 · What you'll learn · 0:19–0:36

By the end of this lecture you'll be able to: tell an iterable from an iterator, step through an iterator with next and write a generator with yield.

## Slide 3 · The big idea · 0:36–1:21

Here's the interview question: What is the difference between an iterable, an iterator and a generator? The answer: an iterable can produce an iterator, for example a list. An iterator remembers its position, and returns items one at a time with next, until it raises StopIteration. A generator is a convenient way to write an iterator using yield. The key points: an iterable gives you an iterator. An iterator remembers its place. A generator is an iterator written with yield. And iterators and generators can be used only once.

## Slide 4 · Code walkthrough · 1:21–2:01

Let's look at the code. Numbers is a list, which is an iterable. Calling iter on it gives us an iterator, and calling next twice returns one and two. Next we define two values, a generator function that yields one and then two. Calling it gives a generator. We check that iter of the generator is the generator itself. Then we turn it into a list twice. The second time it is empty, because the generator is exhausted.

## Slide 5 · Run it: the output · 2:01–2:23

Now let's run it. Here's what Python prints. One and two from the iterator. True, because a generator is its own iterator. Then the list one, two. And finally an empty list, because the generator was already used up.

## Slide 6 · Tips and good habits · 2:23–2:53

A likely follow-up wants a crisp one liner: all generators are iterators, but not all iterators are generators. You can also write an iterator as a class with the iter and next methods. And to say it in one line: an iterable gives you an iterator, and a generator is simply an iterator written with yield.

## Slide 7 · Remember this · 2:53–3:15

If you remember one thing from this lecture, make it this. An iterable gives you an iterator. An iterator remembers its place and can be used only once. And a generator is simply an iterator written with yield.

## Slide 8 · Lab time · 3:15–4:32

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Step by hand: Make an iterator over the string a b c, called letters. Print next of letters three times on one line. Then call next with a default of done, to see what happens when the iterator runs out. Exercise 2, A countdown generator: Write a generator called countdown that yields n, then n minus one, down to one. Print the list of countdown of three. Then make g from countdown of two, and print list of g twice on one line. Predict the output first. Exercise 3, Iterable or iterator?: Make a list called nums and an iterator over it called nums it. On one line, print whether iter of nums is nums, and whether iter of nums it is nums it. Predict first: which one returns itself? Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:32–4:52

Great work. In this lecture you learned to tell an iterable from an iterator, step through an iterator with next and write a generator with yield. Next up: Mutable Default Arguments. See you there.
