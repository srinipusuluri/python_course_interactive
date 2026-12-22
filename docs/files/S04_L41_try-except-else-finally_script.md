# Lecture 41: Try, Except, Else, Finally

**Section 4: Interview Q&A: Basics**  ·  Video length 4:34  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 41: Try, Except, Else, Finally. Good programs expect things to go wrong. Explaining all four parts of a try statement, in the right order, is a sign of a confident Python developer.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: explain what try, except, else and finally do, predict the order the blocks run in and catch a specific exception, not a bare except.

## Slide 3 · The big idea · 0:40–1:16

Here's the interview question: explain try, except, else and finally. The try block holds the risky code. The except block handles a matching error. The else block runs only if no exception occurred. And finally always runs, whether or not an error happened, which makes it the right place for cleanup. The key points: try holds risky code. Except handles the error. Else runs on success. And finally always runs.

## Slide 4 · Code walkthrough · 1:16–1:52

Let's look at the code. The divide function tries a divided by b. If b is zero, the except block for ZeroDivisionError prints cannot divide by zero and returns None. If there is no error, the else block prints success and returns the result. Either way, the finally block prints done, even though the function is returning. We call divide with ten and two, then with one and zero.

## Slide 5 · Run it: the output · 1:52–2:14

Now let's run it. Here's what Python prints. Success, Done, then five point zero. Then cannot divide by zero, Done, and None. Notice that Done appears before the result, because finally runs before the function hands back its value.

## Slide 6 · Tips and good habits · 2:14–2:37

A likely follow up: should you use a bare except? No. Catch specific exceptions, like ZeroDivisionError or ValueError. A bare except hides typos and real bugs. And in one line: finally always runs, and else runs only when the try block succeeded.

## Slide 7 · Remember this · 2:37–2:58

If you remember one thing from this lecture, make it this. Try holds the risky code, except handles a matching error, else runs only on success, and finally always runs, which makes it right for cleanup.

## Slide 8 · Lab time · 2:58–4:11

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, A safe integer parser: Write a function called safe int that returns the text converted to an int, or zero if a ValueError happens. Print the results for the text forty two and the text abc on one line. Exercise 2, Trace the order: Write a function called check. In try, divide ten by n. In except for ZeroDivisionError, print error. In else, print ok and the result. In finally, print cleanup. Predict the output, then call check with five and with zero. Exercise 3, finally beats return: Write a function called early that returns the text from try inside a try block, with a finally block that prints finally runs. Print the result of early, and predict which line appears first. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:11–4:34

Great work. In this lecture you learned to explain what try, except, else and finally do, predict the order the blocks run in and catch a specific exception, not a bare except. Next up: List Comprehension vs Generator. See you there.
