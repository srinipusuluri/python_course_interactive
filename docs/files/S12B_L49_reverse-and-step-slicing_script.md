# Lecture 49: Reverse and Step Slicing

**Section 12B: Advanced Strings & Formatting**  ·  Video length 3:30  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 49: Reverse and Step Slicing. Slicing is not just for taking a piece of a string. With a step you can skip items or walk backwards, which makes reversing text a one-liner.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: use start, stop and step in a slice, reverse strings and lists with [::-1] and check for palindromes by comparing with the reverse.

## Slide 3 · The big idea · 0:41–1:02

Slicing uses [start:stop:step]. A step of -1 walks backwards, so text[::-1] reverses a sequence. Here are the key points. Slices use [start:stop:step]. [::-1] reverses a sequence. [::2] takes every second item. Slices never raise IndexError.

## Slide 4 · Code walkthrough · 1:02–1:38

Let's look at the code. text is Python. A step of minus one reverses it. A step of two takes every second letter. The slice from one to four gives the letters at index one, two and three. The is palindrome function lowercases the word, removes spaces, and compares it with its reverse. Last, a step of minus two walks a list backwards, taking every second number.

## Slide 5 · Run it: the output · 1:38–1:56

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Python reversed is nohtyP. [::-2] on the list gives [5, 3, 1].

## Slide 6 · Tips and good habits · 1:56–2:13

A quick tip: Slices never raise IndexError; they simply return less data. And a good habit to build: [::-1] reverses; [::2] takes every second item.

## Slide 7 · Remember this · 2:13–2:24

If you remember one thing from this lecture, make it this. Slicing uses [start:stop:step].

## Slide 8 · Lab time · 2:24–3:07

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Reverse a word: Print word reversed with a slice. Exercise 2, Odds, evens, last three: Using slices on nums, print every second item from the start, every second item from index 1, and the last three items. Exercise 3, Palindrome check: Write is_palindrome(text) that ignores case and spaces. Print each word with True or False. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:07–3:30

Great work. In this lecture you learned to use start, stop and step in a slice, reverse strings and lists with [::-1] and check for palindromes by comparing with the reverse. Next up: Regular Expressions. See you there.
