# Lecture 52: Decorators

**Section 12C: Advanced Programming Concepts**  ·  Video length 4:03  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 52: Decorators. Sometimes you want to add logging or checks to many functions without editing each one. Decorators let you wrap a function and add that behavior in a single line.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: explain how a decorator wraps a function, write a decorator with an inner wrapper function and keep function names intact with functools.wraps.

## Slide 3 · The big idea · 0:41–1:10

A decorator wraps a function to add behavior without changing its code. The @name syntax applies it when the function is defined. Here are the key points. A decorator takes and returns a function. @deco above def means f = deco(f). wrapper(*args, **kwargs) passes inputs on. @wraps keeps the original __name__.

## Slide 4 · Code walkthrough · 1:10–1:48

Let's look at the code. log_calls takes a function and builds a wrapper around it. The wrapper prints the function name and its arguments, calls the real function, prints the result and returns it. The wraps decorator copies the original name onto the wrapper. Putting at log_calls above add swaps add for the wrapped version. Calling add with two and three shows both messages, and the name still prints as add.

## Slide 5 · Run it: the output · 1:48–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The wrapper printed a line before and after the call. add.__name__ is still add, not wrapper.

## Slide 6 · Tips and good habits · 2:08–2:28

A quick tip: Always use functools.wraps so the wrapped function keeps its name and docstring. And a good habit to build: @decorator above def f is the same as f = decorator(f).

## Slide 7 · Remember this · 2:28–2:44

If you remember one thing from this lecture, make it this. A decorator wraps a function to add behavior without changing its code.

## Slide 8 · Lab time · 2:44–3:40

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Shout decorator: Write a decorator shout that upper-cases what a function returns. Use it on greet(name), which returns "hello, " plus name. Print greet("ada") and greet.__name__. Exercise 2, Count the calls: Write a decorator count_calls that counts runs in wrapper.calls. Decorate square(x), call it for 0 to 3, then print square.calls and square(5). Exercise 3, Decorator with options: Write repeat(times), a decorator that takes an argument and returns a list of times results. Decorate roll(sides), which returns f"d{sides}", with @repeat(3). Print roll(6). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:40–4:03

Great work. In this lecture you learned to explain how a decorator wraps a function, write a decorator with an inner wrapper function and keep function names intact with functools.wraps. Next up: Generators and yield. See you there.
