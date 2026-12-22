# Lecture 56: Garbage Collection in Python

**Section 6: Interview Q&A: Complex**  ·  Video length 4:52  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 56: Garbage Collection in Python. Memory management questions test how well you know what happens under the hood. In a few minutes you'll be able to explain reference counting, cycles and the garbage collector with confidence.

## Slide 2 · What you'll learn · 0:22–0:41

By the end of this lecture you'll be able to: explain reference counting in CPython, show why reference cycles need the gc module and use weakref to watch an object without keeping it.

## Slide 3 · The big idea · 0:41–1:30

Here's the interview question: how does Python manage memory and garbage collection? Here's the answer. CPython uses reference counting. An object is freed as soon as nothing refers to it. But reference counting can't free cycles, where objects refer to each other. So a cyclic garbage collector runs from time to time to find and free them. The key points: each object keeps a count of references. At zero, it's freed right away. A cycle collector cleans up objects that point at each other. And a weak reference lets you watch an object without keeping it alive.

## Slide 4 · Code walkthrough · 1:30–2:09

Let's look at the code. We import gc and weakref, then turn the garbage collector off. A Node has one attribute, other. We make two nodes and point each one at the other, which creates a cycle. A weak reference watches node a. After we delete both names, the cycle still keeps them alive. Then gc dot collect finds the cycle and frees it, so the weak reference returns None. Then we turn it back on.

## Slide 5 · Run it: the output · 2:09–2:30

Now let's run it. Here's what Python prints. Still alive after del: True, because the two nodes still point at each other. Then, freed after collect: True, because the cycle collector found them and cleaned them up.

## Slide 6 · Tips and good habits · 2:30–3:00

A likely follow-up is about the gc module and the del method. Finalizers are unreliable for cleanup, because you can't be sure when they run, so use context managers and with blocks instead. And to say it in one line: CPython frees memory with reference counting, plus a cycle collector for objects that refer to each other.

## Slide 7 · Remember this · 3:00–3:21

If you remember one thing from this lecture, make it this. CPython frees an object as soon as its reference count reaches zero. And a cycle collector cleans up objects that only refer to each other.

## Slide 8 · Lab time · 3:21–4:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count the references: Use sys dot get ref count on the list called data, then give it a second name and check again. Predict, then print whether the count went up by exactly one. Exercise 2, Freed right away: Create a Box object, watch it with a weak reference, then delete the only name for it. Without calling gc dot collect, print whether the weak reference now returns None. Exercise 3, Break a cycle: Disable the garbage collector. Make two Pair objects that point at each other, watch one with a weak reference, and delete both names. Print whether it's alive, run gc dot collect, print again, then turn the collector back on. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:30–4:52

Great work. In this lecture you learned to explain reference counting in CPython, show why reference cycles need the gc module and use weakref to watch an object without keeping it. Next up: Asyncio, Threads or Processes?. See you there.
