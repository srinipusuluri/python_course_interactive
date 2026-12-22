# Lecture 55: Closures and nonlocal

**Section 12C: Advanced Programming Concepts**  ·  Video length 4:02  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 55: Closures and nonlocal. Sometimes a function needs to remember something between calls without a global variable. A closure gives a function its own private memory.

## Slide 2 · What you'll learn · 0:18–0:38

By the end of this lecture you'll be able to: explain how an inner function remembers outer values, change a remembered variable with nonlocal and build function factories that return new functions.

## Slide 3 · The big idea · 0:38–1:06

A closure is an inner function that remembers variables from the function that created it, even after that outer function has finished. Here are the key points. Inner functions remember outer variables. nonlocal lets you change that variable. Each closure has its own private state. Factories return ready-made functions.

## Slide 4 · Code walkthrough · 1:06–1:44

Let's look at the code. make_counter sets count to zero and defines counter inside it. counter uses nonlocal so it can add one to count and return it. make_counter returns counter, and count stays alive with it. c1 is called three times and prints one, two, three. c2 is a fresh counter, so it starts at one. multiplier returns a lambda that remembers factor, so triple of seven gives twenty one.

## Slide 5 · Run it: the output · 1:44–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: c1 counted 1 2 3 while c2 started again at 1. triple(7) printed 21 using the stored factor 3.

## Slide 6 · Tips and good habits · 2:05–2:23

A quick tip: Use nonlocal when the inner function needs to change the remembered variable. And a good habit to build: A closure carries its own private state.

## Slide 7 · Remember this · 2:23–2:43

If you remember one thing from this lecture, make it this. A closure is an inner function that remembers variables from the function that created it, even after that outer function has finished.

## Slide 8 · Lab time · 2:43–3:39

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Greeting factory: Write make_greeter(greeting) that returns a function taking a name and returning "<greeting>, <name>!". Make hi and hola, then print hi("Ana") and hola("Bo"). Exercise 2, Bank balance: Write make_account(balance) that returns deposit(amount). deposit uses nonlocal to add to balance and returns it. Start at 100, then print deposit 50 and deposit 25. Exercise 3, Average tracker: Write make_averager() that returns add(value). add stores each value in a list and returns the running average. Print add(10), add(20) and add(30) with one decimal. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:39–4:02

Great work. In this lecture you learned to explain how an inner function remembers outer values, change a remembered variable with nonlocal and build function factories that return new functions. Next up: Flexible Arguments with *args. See you there.
