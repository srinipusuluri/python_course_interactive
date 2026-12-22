# Lecture 60: Implement an LRU Cache

**Section 6: Interview Q&A: Complex**  ·  Video length 5:34  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 60: Implement an LRU Cache. Implementing an LRU cache is one of the most common coding interview tasks. With an ordered dictionary, you can write a clean, fast solution in about fifteen lines.

## Slide 2 · What you'll learn · 0:21–0:40

By the end of this lecture you'll be able to: explain how an LRU cache decides what to evict, build get and put with OrderedDict and keep both operations at O(1) time.

## Slide 3 · The big idea · 0:40–1:30

Here's the interview question: how would you implement a least recently used cache? Here's the answer. Keep the items in order of use. An ordered dictionary from the collections module does this well. Whenever a key is read or written, move it to the end. When the cache grows past its capacity, remove the item at the front, which is the least recently used. The key points: keep items in order of use. Move to end marks a key as fresh. Pop item, with last set to false, removes the oldest. And both get and put run in constant time.

## Slide 4 · Code walkthrough (1/2) · 1:30–1:59

Let's look at the code. We import OrderedDict from collections. The LRU cache class stores a capacity and an empty ordered dictionary called data. The get method returns minus one if the key is missing. Otherwise, it moves the key to the end, to mark it as the most recently used, and returns its value.

## Slide 5 · Code walkthrough (2/2) · 1:59–2:32

Next, the put method. It stores the value, then moves the key to the end. If the cache now holds more items than its capacity, pop item with last set to false removes the oldest entry at the front. Below that, we test it with a capacity of two. We add a and b, read a, then add c, which evicts b.

## Slide 6 · Run it: the output · 2:32–2:55

Now let's run it. Here's what Python prints. Minus one, because b was evicted. Then one, the value of a. Finally the keys, c then a. Reading a just moved it to the end, so it's now the most recently used.

## Slide 7 · Tips and good habits · 2:55–3:27

A likely follow-up: build it without an ordered dictionary. The classic answer is a hash map for fast lookup, plus a doubly linked list that keeps the order of use. And to say it in one line: an LRU cache is an ordered dictionary. Move a key to the end on every use, and pop the oldest item when it's full.

## Slide 8 · Remember this · 3:27–3:50

If you remember one thing from this lecture, make it this. An LRU cache keeps items in order of use. Move a key to the end on every read or write, and evict from the front when the cache is full.

## Slide 9 · Lab time · 3:50–5:12

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, OrderedDict basics: Start with an ordered dictionary holding a, b and c. Move a to the end, then remove the first item with pop item, last set to false. Print the removed pair, then the remaining keys as a list. Exercise 2, A tiny FIFO cache: Write a function called add for a plain dictionary with room for two items. If it grows past two, delete the oldest key, which is the first one. Add x, y and z, then print the keys as a list. Exercise 3, Your own LRU cache: Write a class called Tiny LRU, using an ordered dictionary, with a get method that returns minus one for a missing key, and a put method. With a capacity of two, put one and two, get one, then put three. Print get two, get one and get three. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:12–5:34

Great work. In this lecture you learned to explain how an LRU cache decides what to evict, build get and put with OrderedDict and keep both operations at O(1) time. Next up: Equality, Hashing and Dict Keys. See you there.
