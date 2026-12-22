# Lecture 89: The Decorator Pattern

**Section 12F: Design Patterns**  ·  Video length 4:04  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 89: The Decorator Pattern. Want to add logging or timing to a function without touching its code? The Decorator pattern wraps extra behavior around it, and Python makes it easy with the at sign.

## Slide 2 · What you'll learn · 0:22–0:44

By the end of this lecture you'll be able to: explain how a decorator adds behavior around a function, write a decorator with a wrapper using args and kwargs and keep the original function name with functools.wraps.

## Slide 3 · The big idea · 0:44–1:13

Decorator is a structural pattern that adds behavior to a function or object without changing its code. Python has the @ syntax for it. Here are the key points. A decorator takes and returns a function. @log_calls means add = log_calls(add). The wrapper runs code before and after. @wraps keeps func.__name__ correct.

## Slide 4 · Code walkthrough · 1:13–1:54

Let's look at the code. log calls takes a function and builds a new one called wrapper. The wrapper prints the function name and its arguments, runs the original function, prints the result and returns it. The wraps line copies the original name onto the wrapper. Putting the at sign log calls above add is the same as writing add equals log calls of add. When we call add with two and three, the extra lines appear.

## Slide 5 · Run it: the output · 1:54–2:13

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The arguments print as a tuple: (2, 3). The name add shows because of @wraps.

## Slide 6 · Tips and good habits · 2:13–2:30

A quick tip: Use it for logging, timing, caching or permission checks. And a good habit to build: Use functools.wraps so the function keeps its name.

## Slide 7 · Remember this · 2:30–2:48

If you remember one thing from this lecture, make it this. Decorator is a structural pattern that adds behavior to a function or object without changing its code.

## Slide 8 · Lab time · 2:48–3:39

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Shout result: Write a decorator shout that makes the wrapped function's returned string uppercase. Decorate greet and print greet("maya"). Exercise 2, Count calls: Write a decorator count_calls that stores the number of calls in wrapper.calls. Decorate ping with @count_calls, call it 3 times, then print ping.calls. Exercise 3, Permission check: Write require_admin so the wrapped function runs only if its first argument is "admin", otherwise it returns "Denied". Print delete("admin") and delete("guest"). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:39–4:04

Great work. In this lecture you learned to explain how a decorator adds behavior around a function, write a decorator with a wrapper using args and kwargs and keep the original function name with functools.wraps. Next up: The Facade Pattern. See you there.
