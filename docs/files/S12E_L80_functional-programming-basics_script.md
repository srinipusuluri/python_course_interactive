# Lecture 80: Functional Programming Basics

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:07  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 80: Functional Programming Basics. Functions that never change outside data are easy to test and easy to trust. Functional style builds programs from small, pure pieces like these.

## Slide 2 · What you'll learn · 0:19–0:39

By the end of this lecture you'll be able to: tell pure functions apart from ones with side effects, Pre-fill function arguments with functools.partial and combine small functions with a compose helper.

## Slide 3 · The big idea · 0:39–1:07

Functional style uses pure functions (same input gives the same output and no side effects), immutable data and small composable pieces such as functools.partial. Here are the key points. Pure: same input, same output. Return new data, do not change inputs. partial(f, x=1) pre-fills an argument. compose(f, g)(x) means f(g(x)).

## Slide 4 · Code walkthrough · 1:07–1:46

Let's look at the code. add tax impure changes the caller's list in place, which is a side effect. add tax pure builds and returns a brand new list instead. When we call the pure one, the original list stays ten and twenty. Next, partial pre-fills the exponent of power with two, giving us a square function, so square of nine is eighty one. Finally, compose joins strip and upper into one function.

## Slide 5 · Run it: the output · 1:46–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: original stayed [10, 20] after the pure call. compose stripped the spaces, then gave HI.

## Slide 6 · Tips and good habits · 2:05–2:24

A quick tip: Pure functions are easy to test because they do not depend on hidden state. And a good habit to build: Avoid changing outside data; return new values instead.

## Slide 7 · Remember this · 2:24–2:45

If you remember one thing from this lecture, make it this. Functional style uses pure functions (same input gives the same output and no side effects), immutable data and small composable pieces such as functools.partial.

## Slide 8 · Lab time · 2:45–3:44

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Make it pure: Write add_item_pure(cart, item) that returns a new list with item added, leaving cart unchanged. Add "eggs" to my_cart, then print the new list and my_cart. Exercise 2, Partial functions: Use partial to make hello and goodbye from greet by pre-filling greeting with "Hello" and "Goodbye". Print hello("Ana") and goodbye("Bo"). Exercise 3, Build a pipeline: Write pipeline(funcs) that uses reduce to return one function applying each step left to right. Print the result for "  Hello World  " and map it over [" A B ", "c"]. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:44–4:07

Great work. In this lecture you learned to tell pure functions apart from ones with side effects, Pre-fill function arguments with functools.partial and combine small functions with a compose helper. Next up: Design Patterns: Factory and Singleton. See you there.
