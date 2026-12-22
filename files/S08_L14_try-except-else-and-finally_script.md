# Lecture 14: try, except, else and finally

**Section 08: Files & Errors**  ·  Video length 3:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 14: try, except, else and finally. Sometimes you need code that runs only on success, and cleanup that must always happen. The else and finally blocks give each job its own place.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: put success-only code in an else block, use finally for cleanup that always runs and write the four blocks in the correct order.

## Slide 3 · The big idea · 0:41–1:10

else runs only when the try block completes without an exception. finally runs whether an exception occurred or not, making it useful for cleanup actions. Here are the key points. else runs only if no error happened. finally runs every single time. Order: try, except, else, finally. Use finally for cleanup work.

## Slide 4 · Code walkthrough · 1:10–1:41

Let's look at the code. The try block divides 12 by 3. If that raised a ZeroDivisionError, the except block would print a warning, but it doesn't. Since there was no error, the else block runs and prints the result. Last, the finally block prints calculation finished, and it would run even if the division had failed.

## Slide 5 · Run it: the output · 1:41–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Division gives a float, so the result is 4.0. finally printed last, after the else block.

## Slide 6 · Tips and good habits · 2:01–2:20

A quick tip: The order is try, except (optional), else (optional), finally (optional). And a good habit to build: Use finally for cleanup that must happen regardless of success or failure.

## Slide 7 · Remember this · 2:20–2:36

If you remember one thing from this lecture, make it this. These blocks provide a structured way to handle success, failure and cleanup.

## Slide 8 · Lab time · 2:36–3:31

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, When else runs: Convert text to int inside try. Catch ValueError with an except that prints Bad number, print Got 25 in else, and print Done in finally. Exercise 2, Both paths: Call check("8") and check("oops"). check converts to int: except prints Invalid, else prints the number times 2, finally prints Checked. Exercise 3, Finally with return: Write divide(a, b) that returns a // b, returns None on ZeroDivisionError, and always prints cleanup in finally. Print divide(9, 2) and divide(1, 0). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:31–3:54

Great work. In this lecture you learned to put success-only code in an else block, use finally for cleanup that always runs and write the four blocks in the correct order. Next up: Importing Modules with import. See you there.
