# Lecture 22: Dictionaries

**Section 5: Data Structures**  ·  Video length 3:27  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:15

Welcome to lecture 22: Dictionaries. A list finds things by position. A dictionary finds them by name, like looking up a word.

## Slide 2 · What you'll learn · 0:15–0:32

By the end of this lecture you'll be able to: create a dictionary of key-value pairs, read, add and update values by key and use get() safely for missing keys.

## Slide 3 · The big idea · 0:32–1:00

A dictionary stores key-value pairs. Keys are unique and are used to look up values. Dictionaries are mutable and are commonly used for structured records. Here are the key points. {key: value} pairs in braces. Keys are unique and used for lookup. d[key] = value adds or updates. d.get(key, default) avoids errors.

## Slide 4 · Code walkthrough · 1:00–1:29

Let's look at the code. student is a dictionary with a name and an age. Assigning to student grade adds a new key and value. student name looks up the value stored under name. get asks for city, which doesn't exist, so it returns the default instead of an error.

## Slide 5 · Run it: the output · 1:29–1:47

Now let's run it. Here's what Python prints. Take a look at the output, and notice: get() returned Not provided instead of failing. The new grade key is in the printed dictionary.

## Slide 6 · Tips and good habits · 1:47–2:05

A quick tip: Use dict[key] to access a required key or dict.get(key) when the key may be missing. And a good habit to build: Dictionaries are ideal for records with named fields.

## Slide 7 · Remember this · 2:05–2:18

If you remember one thing from this lecture, make it this. A dictionary maps a key to its associated value.

## Slide 8 · Lab time · 2:18–3:08

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Phone book: Create a dict with "Ana": "555-1234" and "Ben": "555-9876". Print Ben's number, then add Cy with "555-0000" and print the dict. Exercise 2, Loop through a dict: Given prices = {"tea": 2, "cake": 4}, loop with .items() and print lines like tea costs 2. Exercise 3, Word counter: Count each word in "a b a c b a" using a dict and get(). Print the dict. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:08–3:27

Great work. In this lecture you learned to create a dictionary of key-value pairs, read, add and update values by key and use get() safely for missing keys. Next up: Strings. See you there.
