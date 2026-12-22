# Lecture 43: What Is a Decorator?

**Section 5: Interview Q&A: Intermediate**  ·  Video length 5:01  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 43: What Is a Decorator?. Decorators are everywhere in real Python code, from web frameworks to testing tools, and interviewers love to ask you to write one.

## Slide 2 · What you'll learn · 0:18–0:37

By the end of this lecture you'll be able to: explain what a decorator does to a function, write a decorator with an inner wrapper function and keep the original name with functools.wraps.

## Slide 3 · The big idea · 0:37–1:28

Here's the interview question: What is a decorator, and why would you use one? The answer: a decorator is a function that takes a function, and returns a new function that wraps it. The wrapper adds behavior, like logging, timing, caching or access checks, without changing the original code. Writing the at sign and a name above a def is shorthand for passing the function to that name and saving the result. The key points: a decorator returns a wrapped function. The at sign is just shorthand. Wrappers add extra behavior. And functools dot wraps keeps the original name and docstring.

## Slide 4 · Code walkthrough · 1:28–2:08

Let's look at the code. We import wraps from functools. Count calls is our decorator. It takes a function and defines an inner wrapper that accepts any arguments. Each call adds one to a counter stored on the wrapper, then calls the real function and returns its result. The counter starts at zero, and the decorator returns the wrapper. We put count calls above greet, call greet twice, then print the call count and the function's name.

## Slide 5 · Run it: the output · 2:08–2:29

Now let's run it. Here's what Python prints. Two, because we called greet twice and the wrapper counted each call. And the name greet, not wrapper, because functools dot wraps copied the original name onto the wrapper.

## Slide 6 · Tips and good habits · 2:29–2:59

A likely follow-up is to write a simple decorator on a whiteboard. Practice the shape: an outer function, an inner wrapper that calls the original and returns its result, and a final return of the wrapper. And to say it in one line: a decorator wraps a function to add behavior, without changing its own code.

## Slide 7 · Remember this · 2:59–3:20

If you remember one thing from this lecture, make it this. A decorator takes a function and returns a new function that wraps it. It adds behavior, like logging or timing, without changing the original code.

## Slide 8 · Lab time · 3:20–4:39

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Decorate by hand: Write a function called shout that returns a wrapper, which calls the original function and uppercases the result. Apply it by hand, without the at sign, by passing hello to shout and saving the result as hello. Then print hello of Ana. Exercise 2, Prove what wraps does: Write two decorators, plain and kept, that each return a wrapper. Use functools dot wraps only in kept. Decorate a function called one with plain, and a function called two with kept. Then print both names. Predict the output first. Exercise 3, A logging decorator: Write a decorator called log that prints calling and the function's name before each call, then returns the result. Let the wrapper accept any arguments. Decorate an add function with log, and print add of two and three. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:39–5:01

Great work. In this lecture you learned to explain what a decorator does to a function, write a decorator with an inner wrapper function and keep the original name with functools.wraps. Next up: Shallow vs Deep Copy. See you there.
