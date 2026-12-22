# Lecture 47: Raw Strings

**Section 12B: Advanced Strings & Formatting**  ·  Video length 3:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 47: Raw Strings. Backslashes have a special job in Python strings, which can break file paths and patterns. Raw strings switch that off so you get exactly what you type.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: explain how escape sequences change normal strings, write Windows paths safely with the r prefix and use raw strings for regular expression patterns.

## Slide 3 · The big idea · 0:40–1:09

A raw string starts with r and treats backslashes as normal characters. It is ideal for Windows paths and regular expressions. Here are the key points. r"..." keeps backslashes as typed. \n and \t are escapes in normal strings. Use raw strings for regex patterns. A raw string can't end with one \.

## Slide 4 · Code walkthrough · 1:09–1:45

Let's look at the code. normal is a path without the r prefix, so backslash n becomes a new line and backslash t becomes a tab. raw is the same path with an r in front, so every backslash stays. Printing both lengths shows ten and twelve. Printing raw shows the path as typed. Then re dot findall uses a raw pattern to find every group of digits.

## Slide 5 · Run it: the output · 1:45–2:06

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The normal string is 10 characters, the raw one 12. findall returns the numbers as strings: '42' and '7'.

## Slide 6 · Tips and good habits · 2:06–2:25

A quick tip: A raw string cannot end with a single backslash. And a good habit to build: r'C:\new' keeps the backslash; without r, \n would become a new line.

## Slide 7 · Remember this · 2:25–2:41

If you remember one thing from this lecture, make it this. A raw string starts with r and treats backslashes as normal characters.

## Slide 8 · Lab time · 2:41–3:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Compare lengths: Print the length of a normal string "C:\temp\notes" and of the same text as a raw string, on one line. Exercise 2, Split a path: Print folder, then split it on the backslash and print the list of parts. Exercise 3, Find prices: Use re.findall with a raw pattern to get every price like 3.50 from text. Print the list, then their total with two decimals. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:30–3:53

Great work. In this lecture you learned to explain how escape sequences change normal strings, write Windows paths safely with the r prefix and use raw strings for regular expression patterns. Next up: Multiline Strings. See you there.
