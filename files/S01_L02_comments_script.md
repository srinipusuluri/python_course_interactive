# Lecture 2: Comments

**Section 1: First Steps**  ·  Video length 4:35  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:16

Welcome to lecture 2: Comments. Before we write much code, let's learn how to leave notes for people who read it, including your future self.

## Slide 2 · What you'll learn · 0:16–0:34

By the end of this lecture you'll be able to: write single-line comments with #, write longer notes with # lines or triple quotes and use comments to explain why, not what.

## Slide 3 · The big idea · 0:34–1:21

Comments are notes for humans. Python ignores them while executing your program. Use # for a single-line comment. For a longer note, either start every line with # or wrap the text in triple quotes ('''...''', or the same with double quotes). Clear comments explain why a step exists, not merely repeat the code. Here are the key points. # starts a comment that runs to the end of the line. Python skips comments when it runs your program. Triple quotes can hold a longer note. Good comments explain the reason behind a step.

## Slide 4 · Code walkthrough (1/2) · 1:21–1:43

Let's look at the code. Line two starts with a hash sign, so the whole line is a note for people. On the print line, the code runs and the comment after it is ignored.

## Slide 5 · Code walkthrough (2/2) · 1:43–2:04

Let's keep going. For a longer note, you can start every line with a hash, or wrap the text in triple quotes. Triple single quotes and triple double quotes work the same way.

## Slide 6 · Run it: the output · 2:04–2:21

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Only the two print() lines produce output. Every comment and triple-quoted note is skipped.

## Slide 7 · Tips and good habits · 2:21–2:56

A quick tip: Try changing a comment, or add your own ''' ... ''' block. It will not change the program output. And a good habit to build: Use comments to make code easier for another person (and your future self) to understand. Technically, triple-quoted text is a string that Python ignores when you do not store it in a variable, while # is the official comment symbol.

## Slide 8 · Remember this · 2:56–3:15

If you remember one thing from this lecture, make it this. A comment starts with # and continues to the end of that line. Multi-line notes use several # lines or triple quotes.

## Slide 9 · Lab time · 3:15–4:14

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Label your code: Add a single-line comment above the print() line that says what the program does, and an end-of-line comment after it. Exercise 2, A longer note: Add a three-line note at the top of the file using triple quotes. It should give your name, today's date and what the program does. Then print "Notes do not change output". Exercise 3, Comment out a line: The program prints three lines. Turn the middle print() into a comment so only the first and last lines appear. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:14–4:35

Great work. In this lecture you learned to write single-line comments with #, write longer notes with # lines or triple quotes and use comments to explain why, not what. Next up: The print() Function. See you there.
