# Lecture 11: Opening and Reading Files

**Section 08: Files & Errors**  ·  Video length 3:58  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 11: Opening and Reading Files. Programs forget everything when they stop. Files let you save information and read it back later, and Python makes that easy with open.

## Slide 2 · What you'll learn · 0:19–0:41

By the end of this lecture you'll be able to: open a file for writing and save text into it, open a file for reading and load its contents and use with so files close automatically.

## Slide 3 · The big idea · 0:41–1:10

open() creates a file object used to read or write a file. The with statement is recommended because it closes the file automatically when the block finishes. Here are the key points. open(name, "w") opens for writing. open(name, "r") opens for reading. file.read() returns all the text. with closes the file for you.

## Slide 4 · Code walkthrough · 1:10–1:41

Let's look at the code. The first with block opens class notes dot txt in write mode and writes one sentence into it. When the block ends, the file closes by itself. The second with block opens the same file in read mode, and read loads the whole text into content. After that block, we print content.

## Slide 5 · Run it: the output · 1:41–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The text we wrote came back exactly the same. print ran after the file was already closed.

## Slide 6 · Tips and good habits · 2:01–2:23

A quick tip: This browser demo writes to an in-memory file in the Python runtime, not to your computer's disk. And a good habit to build: Prefer with open(...) as file: so resources are closed reliably.

## Slide 7 · Remember this · 2:23–2:37

If you remember one thing from this lecture, make it this. File handling lets programs store and retrieve information.

## Slide 8 · Lab time · 2:37–3:33

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Write and read back: Write the text Hello, files! into path, then open it again for reading and print what you read. Exercise 2, Read line by line: Write the three words red, green and blue on separate lines into path. Read the file back with a for loop and print each line without its newline. Exercise 3, Closed after with: Write the number 42 as text into path. Read it back, convert it to int and print it doubled. Then print f.closed. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:33–3:58

Great work. In this lecture you learned to open a file for writing and save text into it, open a file for reading and load its contents and use with so files close automatically. Next up: File Modes: Read, Write, Append. See you there.
