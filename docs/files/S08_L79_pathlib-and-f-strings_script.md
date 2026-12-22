# Lecture 79: Pathlib and F-Strings

**Section 8: Python Best Practices**  ·  Video length 5:21  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 79: Pathlib and F-Strings. Gluing file paths together by hand breaks as soon as your code runs on another computer. Pathlib and f-strings make file handling and text formatting clean, safe and readable.

## Slide 2 · What you'll learn · 0:21–0:40

By the end of this lecture you'll be able to: build and join paths with pathlib.Path, take a file name apart with name, stem and suffix and format numbers and text with f-strings.

## Slide 3 · The big idea · 0:40–1:23

Here's the idea. Use pathlib dot Path to work with files and folders, because it works the same on Windows, macOS and Linux. And use f strings to build text. Avoid gluing paths together by hand with plus signs and slashes, and avoid old percent formatting. The key points: the slash operator joins path parts safely. Name, stem, suffix and parent take a path apart. Write text, read text and exists handle most small file jobs. And f strings format numbers, percentages and names clearly.

## Slide 4 · Code walkthrough (1/2) · 1:23–2:01

Let's look at the code. We import Path. The folder is reports joined with twenty twenty six, using the slash operator, and the file path adds sales summary dot c s v. Then we print the parts: the full name, the stem without the extension, the suffix, and the parent folder. With suffix swaps the extension to text. Finally we create the folder, write two lines into the file, and check that it exists.

## Slide 5 · Code walkthrough (2/2) · 2:01–2:28

Now f strings. Total is a large number and rate is a fraction. Inside the braces, comma point two f adds thousands separators and two decimals. Point one percent turns the rate into a percentage with one decimal. And the r flag shows the stem with quotes, using its repr.

## Slide 6 · Run it: the output · 2:28–2:58

Now let's run it. Here's what Python prints. We see the full path, then its name, stem, suffix and parent, and the renamed version. The file exists after we write it. The program creates a small reports folder on your disk. The last line shows the formatted total, the rate as a percentage, and the quoted name.

## Slide 7 · Tips and good habits · 2:58–3:27

A tool tip: the slash operator joins paths, and name, stem, suffix and parent take a path apart, so you never split strings by hand. In practice, read text, write text and exists cover most small file jobs in a single line each. Just remember to pass an encoding of u t f eight.

## Slide 8 · Remember this · 3:27–3:48

If you remember one thing from this lecture, make it this. Path objects replace old string tricks for file paths and work on every operating system. And f strings are the clearest way to format text.

## Slide 9 · Lab time · 3:48–4:58

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Take a path apart: Build a path for photos, then twenty twenty six, then beach day dot j p g, using Path and the slash operator. Print the path in posix form, then its name, stem, suffix and parent. Exercise 2, Write and read a file: Inside a temporary directory, make a path for notes dot text. Write two lines with write text, then print whether it exists, the number of lines, and the first line, using read text. Exercise 3, Format with f-strings: Use f strings to print the price with a thousands separator and two decimals, the discount as a percentage with one decimal, and the order number padded to three digits with zeros. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:58–5:21

Great work. In this lecture you learned to build and join paths with pathlib.Path, take a file name apart with name, stem and suffix and format numbers and text with f-strings. Next up: Choose the Right Data Structure. See you there.
