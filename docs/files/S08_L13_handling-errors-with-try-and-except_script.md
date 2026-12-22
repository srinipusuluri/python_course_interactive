# Lecture 13: Handling Errors with try and except

**Section 08: Files & Errors**  ·  Video length 3:48  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 13: Handling Errors with try and except. Bad input and surprises will happen. With try and except, your program can catch an error and respond politely instead of crashing.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: wrap risky code inside a try block, catch a specific exception with except and print a helpful message instead of a crash.

## Slide 3 · The big idea · 0:40–1:08

A try block contains code that might raise an exception. except handles a matching exception so the program can respond instead of stopping unexpectedly. Here are the key points. try holds code that might fail. except ValueError: catches that error. Catch specific errors, not everything. The program keeps running afterwards.

## Slide 4 · Code walkthrough · 1:08–1:39

Let's look at the code. Inside the try block we ask int to turn the text not a number into a whole number. That can't work, so Python raises a ValueError. The except ValueError block catches it, and instead of a crash with a red traceback, we print a friendly message asking for a valid whole number.

## Slide 5 · Run it: the output · 1:39–1:58

Now let's run it. Here's what Python prints. Take a look at the output, and notice: No traceback appeared, only our friendly message. int() never finished, so number was never set.

## Slide 6 · Tips and good habits · 1:58–2:18

A quick tip: Catch specific exceptions such as ValueError or ZeroDivisionError rather than using a bare except. And a good habit to build: Handle expected errors deliberately and keep error messages useful.

## Slide 7 · Remember this · 2:18–2:32

If you remember one thing from this lecture, make it this. Exception handling lets a program respond to runtime errors.

## Slide 8 · Lab time · 2:32–3:25

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Safe division: Divide 10 by 0 inside try. Catch ZeroDivisionError and print Cannot divide by zero. Exercise 2, Clean a list: Loop over values, convert each to int inside try, and add good ones to a list. Skip bad ones with except ValueError. Print the list. Exercise 3, Two kinds of error: Write safe_get(data, i) that returns data[i], returns Bad index on IndexError and Bad type on TypeError. Print safe_get for indexes 1, 9 and "a". Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:25–3:48

Great work. In this lecture you learned to wrap risky code inside a try block, catch a specific exception with except and print a helpful message instead of a crash. Next up: try, except, else and finally. See you there.
