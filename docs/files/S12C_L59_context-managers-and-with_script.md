# Lecture 59: Context Managers and with

**Section 12C: Advanced Programming Concepts**  ·  Video length 4:04  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 59: Context Managers and with. Files, connections and locks must always be closed, even when something goes wrong. Context managers handle that cleanup for you with the with statement.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: use the with statement to manage resources, write a context manager with @contextmanager and guarantee cleanup with try and finally around yield.

## Slide 3 · The big idea · 0:40–1:10

A context manager sets something up and always cleans it up, even after an error. The with statement uses it; open() is the best-known example. Here are the key points. with sets up and always cleans up. open() closes the file for you. Code before yield is the setup. finally makes cleanup run after errors.

## Slide 4 · Code walkthrough · 1:10–1:49

Let's look at the code. The contextmanager decorator turns the section function into a context manager. It prints a start line, then yields, which is where the body of the with block runs. The finally part prints the end line, no matter what happens. We build a path in the temporary folder, write hello inside the section, and the file closes on its own. Then we open it again and print its contents.

## Slide 5 · Run it: the output · 1:49–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The end line printed right after the with block. Reading the file back printed hello.

## Slide 6 · Tips and good habits · 2:08–2:25

A quick tip: Use @contextmanager from contextlib to write your own in a few lines. And a good habit to build: with guarantees the cleanup code runs.

## Slide 7 · Remember this · 2:25–2:42

If you remember one thing from this lecture, make it this. A context manager sets something up and always cleans it up, even after an error.

## Slide 8 · Lab time · 2:42–3:41

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Tag printer: Use @contextmanager to write tag(name) that prints <name> before the block and </name> after it. Use it as with tag("p") around print("Hello"). Exercise 2, Cleanup after error: Write a context manager resource() that prints open, yields, and prints closed in a finally. Inside the with, print working, then raise ValueError("bad value") and catch it outside. Exercise 3, Temporary folder: Inside with tempfile.TemporaryDirectory(), write alpha and beta lines to log.txt, read them back, print the line count and the first line. After the block, print if the file exists. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:41–4:04

Great work. In this lecture you learned to use the with statement to manage resources, write a context manager with @contextmanager and guarantee cleanup with try and finally around yield. Next up: Counting Loops with enumerate. See you there.
