# Lecture 48: Context Managers and the With Statement

**Section 5: Interview Q&A: Intermediate**  ·  Video length 4:51  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 48: Context Managers and the With Statement. Every time you open a file safely, you use a context manager. Knowing how the with statement works lets you write cleanup code that never gets skipped.

## Slide 2 · What you'll learn · 0:21–0:39

By the end of this lecture you'll be able to: explain what the with statement guarantees, write a context manager class with enter and exit and build one quickly with contextlib.contextmanager.

## Slide 3 · The big idea · 0:39–1:26

Here's the interview question: What is a context manager, and how does the with statement work? The answer: a context manager defines setup and cleanup code. The with statement calls the enter method when the block starts, and the exit method when it ends, even if an error occurs. If exit returns True, the exception is suppressed. Common uses are files, locks and database connections. The key points: setup is paired with cleanup. Enter runs at the start and exit at the end. Exit runs even on errors. And returning True swallows the exception.

## Slide 4 · Code walkthrough · 1:26–2:01

Let's look at the code. The Managed class has an enter method that prints open and returns itself. Its exit method receives the exception type, the exception and the traceback. It prints close, with the error's name or None, then returns True to swallow the error. In the with block we print working, then raise a ValueError. Finally we print program continues, which proves the error was suppressed.

## Slide 5 · Run it: the output · 2:01–2:23

Now let's run it. Here's what Python prints. Open, then working. Then close, with the error type ValueError, so the cleanup ran even though the block failed. And program continues, because the exit method returned True and swallowed the error.

## Slide 6 · Tips and good habits · 2:23–2:51

A likely follow-up is the shortcut: the contextmanager decorator from contextlib. You write a generator, with the setup before yield and the cleanup after it, inside try and finally so the cleanup always runs. And to say it in one line: with gives you setup plus guaranteed cleanup, even when an error happens.

## Slide 7 · Remember this · 2:51–3:13

If you remember one thing from this lecture, make it this. A context manager pairs setup with guaranteed cleanup. The with statement calls enter at the start and exit at the end, even if an error is raised.

## Slide 8 · Lab time · 3:13–4:29

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Trace enter and exit: Write a class called Tag. Its enter method prints an opening b tag, and its exit method prints a closing b tag and returns False. Use it in a with block that prints bold. Exercise 2, Cleanup on error: Write a class called Guard whose exit method prints cleanup and returns False. Inside a try block, use Guard in a with block and raise a KeyError. Catch it with an except block that prints caught. Predict the order first. Exercise 3, Use contextlib: Use the contextmanager decorator from contextlib to write a function called label. It prints start and the name, yields, then prints end and the name in a finally block. Use it in a with block for a job that prints work. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:29–4:51

Great work. In this lecture you learned to explain what the with statement guarantees, write a context manager class with enter and exit and build one quickly with contextlib.contextmanager. Next up: Instance, Class and Static Methods. See you there.
