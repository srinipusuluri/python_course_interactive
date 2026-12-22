# Lecture 51: Sorting with Key Functions

**Section 5: Interview Q&A: Intermediate**  ·  Video length 5:05  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 51: Sorting with Key Functions. Sorting by a custom rule is something you do in almost every project, and interviewers like to check that you know about key functions and stability.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: sort by a custom rule with a key function, use a tuple key for multi-level sorting and know that list.sort works in place and returns None.

## Slide 3 · The big idea · 0:41–1:33

Here's the interview question: How do you sort data by a custom rule, and is Python's sort stable? The answer: use sorted with a key function to get a new sorted list, or the list sort method to sort in place. The sort method returns None. The key function says what to compare. Python's sort is stable, so items with equal keys keep their original order. And a tuple key gives multi level sorting. The key points: sorted returns a new list, and sort works in place. The key says what to compare. Ties keep their order. And tuples sort by several levels.

## Slide 4 · Code walkthrough · 1:33–2:10

Let's look at the code. People is a list of name and age pairs. First we sort by age only, using a key that picks the second item. Next we use a tuple key: minus the age, so the oldest come first, then the name to break ties. Finally, numbers is a small list. We call its sort method and store the result, then print that result next to the list itself.

## Slide 5 · Run it: the output · 2:10–2:35

Now let's run it. Here's what Python prints. Sorted by age, Bo and Di come first and keep their original order. Then the oldest first, with names in order. Finally None, because the sort method returns nothing, next to the list it sorted in place.

## Slide 6 · Tips and good habits · 2:35–3:07

A likely follow-up: sorted works on any iterable, like a tuple, a dictionary or a generator, and always returns a list, while the sort method works only on lists. Also know the reverse option, and that stability lets you sort in passes. And to say it in one line: the key argument defines the rule, and Python's sort is stable.

## Slide 7 · Remember this · 3:07–3:30

If you remember one thing from this lecture, make it this. Use sorted with a key for a new list, or the sort method to sort in place, which returns None. The key says what to compare, and the sort is stable.

## Slide 8 · Lab time · 3:30–4:41

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Sort by length: Sort a list of four words, pear, fig, apple and kiwi, by their length, using sorted with len as the key, and print the result. Predict first: does pear stay before kiwi? Exercise 2, Two-level sort: Take a list of names with scores. Sort by score from high to low, then by name from A to Z, using one tuple key. Print just the names, joined by spaces. Exercise 3, In place returns None: Make a list of five, three and eight. Print the result of calling its sort method, then print the list. Then print sorted with reverse set to True, and the list again, to show that sorted leaves the list alone. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:41–5:05

Great work. In this lecture you learned to sort by a custom rule with a key function, use a tuple key for multi-level sorting and know that list.sort works in place and returns None. Next up: What Is the GIL?. See you there.
