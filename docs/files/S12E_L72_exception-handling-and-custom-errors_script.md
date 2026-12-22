# Lecture 72: Exception Handling and Custom Errors

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:08  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 72: Exception Handling and Custom Errors. Real programs meet bad input, missing money and broken data. Custom exceptions give those problems clear names, and try, except and finally let you handle them calmly.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: define a custom exception by subclassing Exception, signal problems with clear messages using raise and handle errors with try, except and finally blocks.

## Slide 3 · The big idea · 0:42–1:11

Custom exceptions give errors meaningful names. Use raise to signal a problem, try/except to handle it, and finally for cleanup that must always happen. Here are the key points. class MyError(Exception): pass. raise MyError("message") signals a problem. Catch specific errors, not a bare except. finally runs whether or not it failed.

## Slide 4 · Code walkthrough · 1:11–1:53

Let's look at the code. InsufficientFundsError is our own error class, made by subclassing Exception. The withdraw function raises it when the amount is bigger than the balance. In the try block, the first withdrawal works and prints 70. The second one raises our error, so the except block prints Blocked with the message. The finally block prints Transaction finished either way. At the end, turning abc into an int raises a ValueError, and we keep its message to print.

## Slide 5 · Run it: the output · 1:53–2:12

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The second withdraw never printed a number. finally ran after the error was handled.

## Slide 6 · Tips and good habits · 2:12–2:28

A quick tip: Catch specific exceptions rather than a bare except. And a good habit to build: Create your own error by subclassing Exception.

## Slide 7 · Remember this · 2:28–2:41

If you remember one thing from this lecture, make it this. Custom exceptions give errors meaningful names.

## Slide 8 · Lab time · 2:41–3:44

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Raise a custom error: Write set_age(age) that raises NegativeAgeError("Age cannot be negative") for ages below 0, else returns age. Try 30 and -5, printing the result or "Error:" and the message. Exercise 2, Catch specific errors: For each pair, print a / b. Catch ZeroDivisionError and TypeError separately, printing "zero" or "type", and print "checked" in a finally block every time. Exercise 3, Errors that carry data: Write buy(item, qty) that raises StockError when stock is too low, else subtracts and returns what is left. Buy 2 apples, then 5 pears; on error print the message and err.missing. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:44–4:08

Great work. In this lecture you learned to define a custom exception by subclassing Exception, signal problems with clear messages using raise and handle errors with try, except and finally blocks. Next up: File Handling: JSON, CSV and Binary. See you there.
