# Lecture 18: Return Values

**Section 4: Functions**  ·  Video length 3:28  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 18: Return Values. Printing shows a result to a person. Returning hands it back to your program so it can keep working with it.

## Slide 2 · What you'll learn · 0:17–0:35

By the end of this lecture you'll be able to: send a result back with return, store or reuse a returned value and know when to return and when to print.

## Slide 3 · The big idea · 0:35–1:08

return sends a result back to the code that called the function. A function can calculate a value without printing it. The caller can store or use the returned result. Here are the key points. return value ends the function and sends the value back. The caller can store it in a variable. Returned values can be used in expressions. print() shows; return gives.

## Slide 4 · Code walkthrough · 1:08–1:35

Let's look at the code. square takes a number and returns that number times itself. We call square of 5 and store the answer in result, then print it. Because square returns a value, we can use it straight in a sum: square of 3 plus 1.

## Slide 5 · Run it: the output · 1:35–1:50

Now let's run it. Here's what Python prints. Take a look at the output, and notice: square(5) gives 25. square(3) + 1 gives 10.

## Slide 6 · Tips and good habits · 1:50–2:09

A quick tip: print() displays a value; return gives a value back to the caller. And a good habit to build: Prefer returning values when you want functions to compose into larger programs.

## Slide 7 · Remember this · 2:09–2:23

If you remember one thing from this lecture, make it this. return lets a function produce a result for other code to use.

## Slide 8 · Lab time · 2:23–3:08

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Add three: Write add3(a, b, c) that returns the sum. Print add3(1, 2, 3). Exercise 2, Celsius to Fahrenheit: Write to_f(c) that returns c * 9 / 5 + 32. Print to_f(0) and to_f(100). Exercise 3, Is it even?: Write is_even(n) that returns True or False. Use it in an if to print 10 is even. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:08–3:28

Great work. In this lecture you learned to send a result back with return, store or reuse a returned value and know when to return and when to print. Next up: Lists. See you there.
