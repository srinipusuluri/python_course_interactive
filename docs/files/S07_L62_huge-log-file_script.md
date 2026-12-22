# Lecture 62: Process a Huge Log File

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 4:58  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 62: Process a Huge Log File. Real log files can be bigger than your computer's memory, so interviewers love asking how you would process one. The answer shows whether you really understand how Python reads files.

## Slide 2 · What you'll learn · 0:22–0:44

By the end of this lecture you'll be able to: explain why read fails on very large files, stream a file one line at a time with a for loop and filter lines lazily with a generator function.

## Slide 3 · The big idea · 0:44–1:30

Here's the interview question: you must count the errors in a twenty gigabyte log file. How do you do it without running out of memory? The answer: never read the whole file with read or readlines. Loop over the file object instead, which reads one line at a time, and use a generator to filter. The key points: iterating a file reads one line at a time. A generator yields matching lines without storing them all. The with statement always closes the file. And for binary files, read in fixed-size chunks.

## Slide 4 · Code walkthrough · 1:30–2:08

Let's look at the code. First we create a small sample log file in a temporary folder, with four lines. Then the function error lines opens the file with a with statement and loops over it, one line at a time. When a line starts with ERROR, it yields the stripped line. At the bottom we turn the generator into a list, then print how many errors we found and the error lines themselves.

## Slide 5 · Run it: the output · 2:08–2:30

Now let's run it. Here's what Python prints. First the number two, because there are two error lines. Then the list of those two lines. Notice there is no newline at the end of each one, because we stripped it.

## Slide 6 · Tips and good habits · 2:30–3:02

A likely follow-up is, what about binary files? Read them in fixed-size chunks inside a loop. And always open files with the with statement, so they get closed even when an error happens. If you want to say it in one line: loop over the file, do not load it. Memory stays small, no matter how large the file is.

## Slide 7 · Remember this · 3:02–3:22

If you remember one thing from this lecture, make it this. Never load a huge file with read or readlines. Loop over the file object, one line at a time, and filter with a generator.

## Slide 8 · Lab time · 3:22–4:33

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count lines lazily: The log is a string IO object that behaves like a file. Loop over it one line at a time, and count the lines that start with ERROR. Print the count. Exercise 2, A filtering generator: Write a generator called level lines that yields the stripped lines that start with a given level. Predict what type it returns, print the type name, then print the results as a list. Exercise 3, Read a file in chunks: Inside a temporary directory, write ten thousand bytes to a binary file. Read it back in chunks of four thousand ninety six bytes with a while loop. Print the number of chunks and the total number of bytes. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:33–4:58

Great work. In this lecture you learned to explain why read fails on very large files, stream a file one line at a time with a for loop and filter lines lazily with a generator function. Next up: Remove Duplicates, Keep Order. See you there.
