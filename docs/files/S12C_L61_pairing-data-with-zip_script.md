# Lecture 61: Pairing Data with zip

**Section 12C: Advanced Programming Concepts**  ·  Video length 3:47  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 61: Pairing Data with zip. Data often lives in separate lists that belong together, like names and scores. zip lines them up side by side so you can loop over them as pairs.

## Slide 2 · What you'll learn · 0:22–0:43

By the end of this lecture you'll be able to: loop over several lists in parallel with zip(), build a dictionary from two lists with dict(zip()) and unzip a list of pairs with zip(*pairs).

## Slide 3 · The big idea · 0:43–1:07

zip() pairs up items from several iterables position by position. It stops at the shortest one. Here are the key points. zip() pairs items by position. It stops at the shortest iterable. dict(zip(keys, values)) builds a dict. zip(*pairs) unzips into tuples.

## Slide 4 · Code walkthrough · 1:07–1:45

Let's look at the code. names and scores are two lists that line up. zip pairs them by position, so the loop gets each name with its score. Passing the zip to dict turns those pairs into keys and values. Finally, pairs is a list of letter and number tuples. Star pairs feeds each tuple into zip, which regroups them, so letters gets a and b, and numbers gets one and two.

## Slide 5 · Run it: the output · 1:45–2:03

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Each name printed beside its matching score. Unzipping gave back tuples, not lists.

## Slide 6 · Tips and good habits · 2:03–2:18

A quick tip: dict(zip(keys, values)) quickly builds a dictionary. And a good habit to build: zip(*pairs) does the reverse: it unzips.

## Slide 7 · Remember this · 2:18–2:33

If you remember one thing from this lecture, make it this. zip() pairs up items from several iterables position by position.

## Slide 8 · Lab time · 2:33–3:23

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Price list: Use zip to loop over items and prices together and print each as "pen: $1.50", with two decimals. Exercise 2, Shortest wins: Print list(zip(a, b)) to see zip stop at the shorter list. Then print dict(zip(b, a)). Exercise 3, Grade the quiz: Zip answers with correct. Print Score: and the number of matches out of 4, then a list of question numbers, counted from 1, that were wrong. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:23–3:47

Great work. In this lecture you learned to loop over several lists in parallel with zip(), build a dictionary from two lists with dict(zip()) and unzip a list of pairs with zip(*pairs). Next up: Advanced Inheritance with super(). See you there.
