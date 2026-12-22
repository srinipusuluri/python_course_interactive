# Lecture 25: String Slicing

**Section 6: Strings & Collections**  ·  Video length 3:10  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 25: String Slicing. Need the first three letters of a code, or a word backwards? Slicing cuts out exactly the part you want.

## Slide 2 · What you'll learn · 0:17–0:32

By the end of this lecture you'll be able to: slice with [start:stop:step], use negative indexes from the end and reverse a string with [::-1].

## Slide 3 · The big idea · 0:32–1:01

Slicing extracts part of a sequence using [start:stop:step]. The start is included and stop is excluded. Negative indexes count from the end. Here are the key points. start is included, stop is excluded. Leave start or stop out to go to the edge. Negative numbers count from the end. Slicing makes a new string.

## Slide 4 · Code walkthrough · 1:01–1:29

Let's look at the code. word is PYTHON. Zero to 3 takes the first three letters. 2 with nothing after takes from index 2 to the end. Minus 3 with nothing after takes the last three letters. A step of minus 1 walks backwards, which reverses the word.

## Slide 5 · Run it: the output · 1:29–1:46

Now let's run it. Here's what Python prints. Take a look at the output, and notice: word[0:3] is PYT; index 3 is not included. word[::-1] reverses the text.

## Slide 6 · Tips and good habits · 1:46–2:01

A quick tip: Examples: text[:3], text[2:], text[::-1]. And a good habit to build: Slicing creates a new string; it does not modify the original.

## Slide 7 · Remember this · 2:01–2:14

If you remember one thing from this lecture, make it this. Slicing selects a portion of a string or other sequence.

## Slide 8 · Lab time · 2:14–2:53

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Area code: Given phone = "214-555-0199", print the first three characters and the last four. Exercise 2, Every other letter: Print every second letter of "abcdefgh" using a step. Exercise 3, Palindrome check: Print whether "level" reads the same backwards, and whether "python" does. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 2:53–3:10

Great work. In this lecture you learned to slice with [start:stop:step], use negative indexes from the end and reverse a string with [::-1]. Next up: String Methods. See you there.
