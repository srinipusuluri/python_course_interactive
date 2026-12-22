# Lecture 39: Are Strings Mutable?

**Section 4: Interview Q&A: Basics**  ·  Video length 4:29  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 39: Are Strings Mutable?. Strings are everywhere in Python, so interviewers check whether you know they never change. That fact shapes how you build and edit text.

## Slide 2 · What you'll learn · 0:18–0:35

By the end of this lecture you'll be able to: explain why strings are immutable, use string methods that return new strings and build text efficiently with join.

## Slide 3 · The big idea · 0:35–1:14

Here's the interview question: are strings mutable, and how do you change a string? No, strings are immutable. Methods such as replace, upper, or slicing return a new string, and leave the original unchanged. To build text efficiently, collect the pieces in a list and join them. The key points: assigning to one character raises a TypeError. String methods return new strings. The original never changes. And join is the right way to combine many pieces.

## Slide 4 · Code walkthrough · 1:14–1:52

Let's look at the code. We set s to python, then try to change its first letter to a capital P. That raises a TypeError, which we catch and print. Next we print s and s dot capitalize. Capitalize returns a new string, so s is still lowercase. Then we strip the spaces from the ends of a text and split it on commas. Finally, join glues three pieces into a date with dashes.

## Slide 5 · Run it: the output · 1:52–2:16

Now let's run it. Here's what Python prints. The error says a str object does not support item assignment. Then python and Python, so the original did not change. Then the split list, where b still has a space. And the joined date.

## Slide 6 · Tips and good habits · 2:16–2:46

A good point to add: using plus equals on a string inside a big loop can be slow, because each step builds a brand new string. Collect the pieces in a list, and call join once at the end. And in one line: strings never change in place, and every string method returns a new string.

## Slide 7 · Remember this · 2:46–3:06

If you remember one thing from this lecture, make it this. Strings are immutable. Methods like replace and upper return a new string, and leave the original alone. And build long text with join.

## Slide 8 · Lab time · 3:06–4:09

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, The original stays put: Set word to hello, and loud to word dot upper. Predict the result, then print word and loud on one line. Exercise 2, Change a letter the right way: You can't assign to the first letter of word. Instead, build a new string from the letter j plus a slice of word, so hello becomes jello. Print the new string and the original word. Exercise 3, Build text with join: Inside a loop, collect the numbers one to five as strings in a list. Then use join with a dash to print them as one string. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:09–4:29

Great work. In this lecture you learned to explain why strings are immutable, use string methods that return new strings and build text efficiently with join. Next up: What Does range Return?. See you there.
