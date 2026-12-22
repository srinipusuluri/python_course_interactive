# Lecture 36: Handling Missing Dictionary Keys

**Section 4: Interview Q&A: Basics**  ·  Video length 4:18  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 36: Handling Missing Dictionary Keys. Real data is messy, and keys go missing all the time. Knowing the safe ways to read a dictionary keeps your programs from crashing.

## Slide 2 · What you'll learn · 0:19–0:37

By the end of this lecture you'll be able to: read a key safely with get and a default, insert a missing key with setdefault and group values automatically with defaultdict.

## Slide 3 · The big idea · 0:37–1:20

Here's the interview question: how do you handle a key that may not exist in a dictionary? Use get with a default to avoid a KeyError. Use setdefault to insert a default when the key is missing. Or use defaultdict from collections to create values automatically. You can also check with the in operator, or catch the KeyError. The key points: square brackets raise a KeyError for a missing key. Get returns a default instead. Setdefault inserts one. And defaultdict creates values for you.

## Slide 4 · Code walkthrough · 1:20–1:56

Let's look at the code. Prices has only apple. Getting pear returns None, and with a second argument it returns zero. Reading pear with square brackets raises a KeyError, which we catch and print. Then setdefault adds kiwi at two point five, because it was missing. Finally, a defaultdict of lists groups words by their first letter. Each missing letter starts as an empty list, so append just works.

## Slide 5 · Run it: the output · 1:56–2:16

Now let's run it. Here's what Python prints. None and zero from get. Then the KeyError message for pear. Then the dictionary with kiwi added by setdefault. And finally the words grouped by first letter.

## Slide 6 · Tips and good habits · 2:16–2:40

A likely follow up: what does get return when the key is missing? None, by default. Pass a second argument, like zero, for a more useful default. And in one line: use get for safe reads, and defaultdict for automatic grouping or counting.

## Slide 7 · Remember this · 2:40–2:59

If you remember one thing from this lecture, make it this. Use get with a default to read safely, setdefault to insert a missing key, and defaultdict from collections to create values automatically.

## Slide 8 · Lab time · 2:59–3:56

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Safe reads with get: Given a stock dictionary with three apples, print the count of apple and of mango on one line. Use get with a default of zero, so nothing crashes. Exercise 2, Count letters: Use a defaultdict of int to count each letter in the word banana. Print the result as a normal dictionary. Exercise 3, Group with setdefault: Group the words hi, cat, ok and dog by their length into a plain dictionary. Use setdefault with an empty list, then append. Print the dictionary. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:56–4:18

Great work. In this lecture you learned to read a key safely with get and a default, insert a missing key with setdefault and group values automatically with defaultdict. Next up: Break, Continue and Pass. See you there.
