# Lecture 8: Formatting Output

**Section 2: Input & Decisions**  ·  Video length 3:26  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:15

Welcome to lecture 8: Formatting Output. Input brings information in. Output is how your program gives results back in a clear, readable way.

## Slide 2 · What you'll learn · 0:15–0:32

By the end of this lecture you'll be able to: print several values with commas, format dates and lines with sep and end and format numbers neatly with f-strings.

## Slide 3 · The big idea · 0:32–1:02

Output is information a program gives back. print() is the simplest output tool. It can print several values, use sep and end to control spacing and line endings, and format values with f-strings. Here are the key points. Commas add a space between values. sep changes the separator. end changes the line ending. {value:.2f} rounds to two decimals.

## Slide 4 · Code walkthrough · 1:02–1:37

Let's look at the code. We store a name and a score. The first print uses a comma, so Python adds a space. sep equals dash joins the year, month and day into a date. end replaces the new line, so done appears on the same line as Loading. Finally, two f-strings put values in a sentence and show the score with two decimals.

## Slide 5 · Run it: the output · 1:37–1:52

Now let's run it. Here's what Python prints. Take a look at the output, and notice: sep="-" builds 2026-12-31. 92.5 becomes 92.50 with :.2f.

## Slide 6 · Tips and good habits · 1:52–2:08

A quick tip: An f-string begins with f and places expressions inside curly braces. And a good habit to build: Use f-strings for readable formatted messages.

## Slide 7 · Remember this · 2:08–2:21

If you remember one thing from this lecture, make it this. Input comes into a program; output communicates a result.

## Slide 8 · Lab time · 2:21–3:06

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Time stamp: Print the hours 9, minutes 5 and seconds 30 as 9:5:30 using sep. Exercise 2, Progress bar: Use a print with end="" three times to print [###] on one line, then print a final message Complete. Exercise 3, Report card: Given subject = "Math" and marks = 87.456, print: Math: 87.46 using an f-string. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:06–3:26

Great work. In this lecture you learned to print several values with commas, format dates and lines with sep and end and format numbers neatly with f-strings. Next up: if, elif and else. See you there.
