# Lecture 26: String Methods

**Section 6: Strings & Collections**  ·  Video length 3:36  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:16

Welcome to lecture 26: String Methods. Cleaning up messy text is a daily task. Python gives you a toolbox of string methods for it.

## Slide 2 · What you'll learn · 0:16–0:36

By the end of this lecture you'll be able to: clean text with strip(), upper(), lower() and title(), change and split text with replace(), split() and join() and search text with find(), count() and startswith().

## Slide 3 · The big idea · 0:36–1:04

String methods perform common text operations. This example shows ten you will use often: strip, upper, lower, title, replace, split, join, find, count and startswith. Here are the key points. Call methods with a dot: text.upper(). strip() removes outer spaces. split() makes a list; join() makes a string. Methods return new values.

## Slide 4 · Code walkthrough · 1:04–1:38

Let's look at the code. text has extra spaces around it, so strip removes them first. upper, lower and title change the case. replace swaps fun for powerful. split breaks the text into a list of words, and join glues them back with dashes. find gives the position of is, count tells how many n's there are, and startswith checks the beginning.

## Slide 5 · Run it: the output · 1:38–1:55

Now let's run it. Here's what Python prints. Take a look at the output, and notice: find() returns 7, the index where "is" starts. join() used - between the words.

## Slide 6 · Tips and good habits · 1:55–2:11

A quick tip: Methods are called with dot notation: value.method(). And a good habit to build: Remember that most string methods return a new string or list.

## Slide 7 · Remember this · 2:11–2:23

If you remember one thing from this lecture, make it this. String methods make everyday text processing easier.

## Slide 8 · Lab time · 2:23–3:14

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Tidy a name: Clean name = "   ada LOVELACE  " so it prints as Ada Lovelace. Exercise 2, CSV to list: Split "red,green,blue" on commas into a list and print it. Then join the list with " | " and print that. Exercise 3, File checker: Given filename = "report_2026.pdf", print whether it ends with ".pdf", how many times "0" appears, and the name with "2026" replaced by "2027". Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:14–3:36

Great work. In this lecture you learned to clean text with strip(), upper(), lower() and title(), change and split text with replace(), split() and join() and search text with find(), count() and startswith(). Next up: List Comprehensions. See you there.
