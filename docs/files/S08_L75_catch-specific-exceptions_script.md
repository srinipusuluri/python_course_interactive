# Lecture 75: Catch Specific Exceptions

**Section 8: Python Best Practices**  ·  Video length 5:17  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 75: Catch Specific Exceptions. A bare except can hide real bugs and make problems very hard to find. Catching only the errors you expect keeps your program honest and easy to debug.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: catch the narrowest exception you can handle, keep only the risky line inside the try block and use else and finally for success and cleanup.

## Slide 3 · The big idea · 0:40–1:24

Here's the idea. Catch the narrowest exception you can actually handle, such as a ValueError, a KeyError or a FileNotFoundError, and keep the try block small. Avoid a bare except, or except Exception, because it silently hides real bugs. If you cannot fix a problem, let it propagate, or log it and raise it again. The key points: catch specific errors, not everything. Put only the risky line inside try. Never hide bugs with a bare except. And if you cannot fix it, let it bubble up.

## Slide 4 · Code walkthrough (1/2) · 1:24–2:00

Let's look at the code. The parse age function puts only the risky line, int of text, inside the try block. If the text is not a whole number, the except ValueError part prints a friendly message and returns None. The else part runs only when no error happened, and returns the age. Then we call it with forty two, which works, and with the word forty, which fails.

## Slide 5 · Code walkthrough (2/2) · 2:00–2:26

The second example reads a setting. We try to look up language in the settings dictionary, but it is not there, so Python raises a KeyError. We catch exactly that error and fall back to English, which is a clear and expected default. Then we print the language.

## Slide 6 · Run it: the output · 2:26–2:48

Now let's run it. Here's what Python prints. Forty two converts fine. The word forty triggers our ValueError message, and then None is printed as the return value. Finally the missing language key falls back to e n, for English.

## Slide 7 · Tips and good habits · 2:48–3:16

A tool tip: use else for code that should run only when no error happened, and finally for cleanup that must always run. In practice, Python prefers a style called easier to ask forgiveness than permission. Try the action directly, and handle the one specific error, instead of checking every condition first.

## Slide 8 · Remember this · 3:16–3:32

If you remember one thing from this lecture, make it this. Catch specific exceptions, keep your try blocks short, and never silence errors with a bare except.

## Slide 9 · Lab time · 3:32–4:54

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Safe division: Write a function called safe divide that returns a divided by b, but returns None when a zero division error happens. Catch only that error. Print ten divided by four, and one divided by zero. Exercise 2, Try, except, else, finally: Write a function called to int that uses try, except ValueError, else and finally. Print good or bad with the value, always print finished with the text, and return the number or None. Test it on seven and on the letter x. Exercise 3, Let real bugs through: Write a function called get port that returns the port from a config dictionary, or eight zero eight zero on a KeyError only. Print it for a config with port five thousand and for an empty config. Then call it with None, and show that the TypeError is not hidden. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:54–5:17

Great work. In this lecture you learned to catch the narrowest exception you can handle, keep only the risky line inside the try block and use else and finally for success and cleanup. Next up: Avoid Mutable Default Arguments. See you there.
