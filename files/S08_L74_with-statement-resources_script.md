# Lecture 74: Use with for Files and Resources

**Section 8: Python Best Practices**  ·  Video length 5:32  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 74: Use with for Files and Resources. Files, network connections and locks must be closed, or your program leaks resources and can lose data. The with statement closes them for you, every time.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: open and read files safely with a with block, explain why with closes resources even on errors and write a small context manager with contextlib.

## Slide 3 · The big idea · 0:41–1:26

Here's the idea. Open files, network connections and locks with a with statement. The resource is closed automatically at the end of the block, even if an error happens in the middle. Avoid calling open without close, because forgotten files leak resources and can lose unsaved data. The key points: with closes the file when the block ends. Cleanup still happens if an error is raised. Always pass an encoding of u t f eight for text files. And the contextmanager decorator lets you build your own with helpers.

## Slide 4 · Code walkthrough (1/2) · 1:26–2:05

Let's look at the code. First we import contextmanager. The first with block opens notes dot text for writing, with u t f eight encoding, and writes two lines. When the block ends, the file is closed. The second with block opens the same file for reading and loops over it line by line, printing each line without the newline. After the block, we print file dot closed to prove the file was closed for us.

## Slide 5 · Code walkthrough (2/2) · 2:05–2:35

Now our own context manager. The step function is decorated with contextmanager. It prints start, then yields, which is where the body of the with block runs. The finally part prints end, and it runs even if the block fails. At the bottom, with step cleanup wraps one print, so we see start, working, then end.

## Slide 6 · Run it: the output · 2:35–3:04

Now let's run it. Here's what Python prints. We read both lines back, and file closed is True, so with did the closing for us. Then our own context manager prints start cleanup, the body prints working, and the finally part prints end cleanup. The program creates a small notes file in the current folder.

## Slide 7 · Tips and good habits · 3:04–3:35

A tool tip: always pass an encoding of u t f eight when you open a text file, so the code behaves the same on every computer. In practice, you can write your own context managers, with the contextmanager decorator or with a class that has enter and exit methods. Use them for any setup that needs guaranteed cleanup.

## Slide 8 · Remember this · 3:35–3:54

If you remember one thing from this lecture, make it this. A with block closes the file or resource for you when the block ends, even when an error happens inside it.

## Slide 9 · Lab time · 3:54–5:09

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Write and read safely: Inside a temporary directory, use with to write the tasks list to a file, one task per line, then read it back. Print the number of lines with the last line, and whether the file is closed. Exercise 2, Closed even on error: Open a string I O buffer with a with block, and raise a ValueError with the message boom inside it. Catch the error outside the block, print it, then print whether the buffer is closed. Exercise 3, Your own context manager: Use the contextmanager decorator to write a function called section that prints begin and end with the name, using try and finally. Use it once normally, then once where the body raises a KeyError that you catch outside. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:09–5:32

Great work. In this lecture you learned to open and read files safely with a with block, explain why with closes resources even on errors and write a small context manager with contextlib. Next up: Catch Specific Exceptions. See you there.
