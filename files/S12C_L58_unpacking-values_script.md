# Lecture 58: Unpacking Values

**Section 12C: Advanced Programming Concepts**  ·  Video length 4:10  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 58: Unpacking Values. Pulling values out of a list one index at a time is slow and messy. Unpacking assigns many names in one clean line, and can even swap values.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: assign several names from a sequence at once, collect leftover items with a starred name and swap variables and merge dictionaries in one line.

## Slide 3 · The big idea · 0:42–1:12

Unpacking assigns the items of a sequence to several names at once. A starred name collects the leftovers, and ** merges dictionaries. Here are the key points. a, b = pair assigns both names. *rest collects leftovers into a list. x, y = y, x swaps two values. {**a, **b} merges; later keys win.

## Slide 4 · Code walkthrough · 1:12–1:50

Let's look at the code. a gets the first item and star b collects the rest into a list. With the word Python, first and last take the outer letters, and middle takes the four in between. x and y swap places in one line, with no temporary variable. Double star merges two dictionaries, and size from custom wins. Last, nested unpacking pulls the name and both coordinates out at once.

## Slide 5 · Run it: the output · 1:50–2:10

Now let's run it. Here's what Python prints. Take a look at the output, and notice: middle became a list: ['Y', 'T', 'H', 'O']. The merged dict kept size 16 from custom.

## Slide 6 · Tips and good habits · 2:10–2:31

A quick tip: Use _ for values you do not need. And a good habit to build: a, *b = values puts the first item in a and the rest in the list b.

## Slide 7 · Remember this · 2:31–2:47

If you remember one thing from this lecture, make it this. Unpacking assigns the items of a sequence to several names at once.

## Slide 8 · Lab time · 2:47–3:46

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Split a record: Unpack record = ("Ana", 29, "Austin") into name, age and city in one line. Print "Ana is 29 and lives in Austin" using those names. Exercise 2, Head and tail: From scores = [72, 88, 95, 61, 80], unpack first, a starred middle and last. Print first and last, then the middle list, then the sum of middle. Exercise 3, Merge a config: Merge base and override with {**base, **override}, so override wins. Loop over the items, unpacking key and value, and print each as key=value. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:46–4:10

Great work. In this lecture you learned to assign several names from a sequence at once, collect leftover items with a starred name and swap variables and merge dictionaries in one line. Next up: Context Managers and with. See you there.
