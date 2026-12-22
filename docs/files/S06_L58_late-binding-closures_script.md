# Lecture 58: Late Binding in Closures

**Section 6: Interview Q&A: Complex**  ·  Video length 4:44  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 58: Late Binding in Closures. This little puzzle trips up even experienced developers. Once you see why it happens, you'll understand exactly what a closure remembers.

## Slide 2 · What you'll learn · 0:17–0:36

By the end of this lecture you'll be able to: explain why closures capture variables, not values, fix late binding with a default argument and use a factory function to freeze each value.

## Slide 3 · The big idea · 0:36–1:25

Here's the interview question: why does a list of lambdas built in a loop over range three return two, two, two? And how do you fix it? Here's the answer. A closure remembers the variable i, not its value at the moment it was created. All three lambdas read i after the loop has ended, when i is two. The key points: closures capture variables, not values. Every lambda looks up i later, when it's called. One fix is to bind the current value as a default argument. Another fix is a factory function, or functools dot partial.

## Slide 4 · Code walkthrough · 1:25–2:04

Let's look at the code. The first line builds three lambdas in a list comprehension, and each one returns i. When we call them, they all return two. Next, the fixed version gives each lambda a default argument, i equals i, which saves the current value when the lambda is made. That gives zero, one, two. Finally, the make function is a factory. Each call creates a new scope, so each lambda keeps its own i.

## Slide 5 · Run it: the output · 2:04–2:26

Now let's run it. Here's what Python prints. First, two, two, two, because every lambda reads i after the loop is done. Then zero, one, two, twice: once from the default argument fix, and once from the factory function.

## Slide 6 · Tips and good habits · 2:26–2:53

A likely follow-up: this question tests whether you know that closures capture variables, not values. So be ready to give a second fix, like a factory function or functools dot partial. And to say it in one line: closures capture variables, so bind the current value with a default argument.

## Slide 7 · Remember this · 2:53–3:15

If you remember one thing from this lecture, make it this. A closure remembers the variable, not its value. Lambdas made in a loop all see the final value, unless you bind it, for example with a default argument.

## Slide 8 · Lab time · 3:15–4:21

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Predict the closures: Build a list of lambdas that each return n times ten, for n in range three. Predict the output, then print a list of the results of calling each one. Exercise 2, Fix it with a default: Rebuild the list from exercise one as fixed makers, using a default argument, so the calls return zero, ten and twenty. Print the results. Exercise 3, Fix it with partial: Write a function called times that returns n times k. Use functools dot partial to make one function for each n in range three, with k set to ten. Then print a list of their results. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:21–4:44

Great work. In this lecture you learned to explain why closures capture variables, not values, fix late binding with a default argument and use a factory function to freeze each value. Next up: Speed Up Recursion with Memoization. See you there.
