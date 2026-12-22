# Lecture 80: Choose the Right Data Structure

**Section 8: Python Best Practices**  ·  Video length 4:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 80: Choose the Right Data Structure. The right data structure can make your code both shorter and much faster. Python's built-ins and the collections module give you a ready-made tool for almost every job.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: use a set or dict for fast membership tests, count and group items with Counter and defaultdict and run a simple queue with deque.

## Slide 3 · The big idea · 0:41–1:22

Here's the idea. Pick the structure that matches the job. A set or a dictionary finds an item in constant time, while a list has to scan every item. From the collections module, use Counter to count, defaultdict to group, and deque for queues. The right choice often makes code both shorter and faster. The key points: sets and dictionaries give fast lookups. Counter counts for you. Defaultdict groups without checking for keys. And deque removes items from the front quickly.

## Slide 4 · Code walkthrough · 1:22–1:59

Let's look at the code. Allowed is a set, so checking whether write or admin is in it is instant. Next we split a sentence into words, and Counter finds the two most common. A defaultdict of lists groups the words by their length, with no key checks. A deque holds three jobs, and pop left takes the first one quickly. Finally, sorted of set removes duplicate words and sorts the rest.

## Slide 5 · Run it: the output · 1:59–2:26

Now let's run it. Here's what Python prints. Write is allowed and admin is not. To and be each appear twice. The words are grouped by length, with question alone at eight letters. The queue hands out job one first. And the last line lists each unique word, sorted.

## Slide 6 · Tips and good habits · 2:26–2:57

A tool tip: measure before you optimize. Use timeit for small snippets or c profile for a whole program to find the real slow part. In practice, a list is best for ordered items you loop over, and a tuple is best for fixed records. Reach for a set or a dictionary as soon as you need fast lookups.

## Slide 7 · Remember this · 2:57–3:14

If you remember one thing from this lecture, make it this. Use sets and dictionaries for fast lookups, Counter for counting, defaultdict for grouping, and deque for queues.

## Slide 8 · Lab time · 3:14–4:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Find the first duplicate: Loop over the ids and use a set called seen to find the first id that appears twice. Print it, then print how many unique ids there are. Exercise 2, Count and group: Use Counter to print the two most common letters in the word Mississippi. Then use a defaultdict of lists to group the fruits by their first letter, and print the result as a dictionary. Exercise 3, A queue with deque: Add Cy to the end of the line, serve the person at the front with pop left, then put a V I P at the front. Print who was served and the line. Then keep only the last three visited pages with a deque that has a max length of three. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:30–4:54

Great work. In this lecture you learned to use a set or dict for fast membership tests, count and group items with Counter and defaultdict and run a simple queue with deque. Next up: Config, Secrets and the Main Guard. See you there.
