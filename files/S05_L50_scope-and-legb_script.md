# Lecture 50: Scope and the LEGB Rule

**Section 5: Interview Q&A: Intermediate**  ·  Video length 5:23  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 50: Scope and the LEGB Rule. Scope explains many confusing bugs, like a variable that won't change or an UnboundLocalError. The LEGB rule gives you a clear answer every time.

## Slide 2 · What you'll learn · 0:19–0:37

By the end of this lecture you'll be able to: name the four scopes Python searches in order, change an enclosing variable with nonlocal and change a module variable with global.

## Slide 3 · The big idea · 0:37–1:25

Here's the interview question: Explain variable scope and the LEGB rule. The answer: Python looks up names in this order. Local, then the enclosing function, then global, meaning the module, then built in. That spells L E G B. Assigning to a name inside a function makes it local, unless you declare it global or nonlocal. And it's better to pass values in and return results than to change globals. The key points: the lookup order is L E G B. Assignment makes a name local. Nonlocal reaches the enclosing function. And global reaches the module.

## Slide 4 · Code walkthrough (1/2) · 1:25–2:02

Let's look at the code. X starts as the string global at module level. Inside outer, a new local x is set to enclosing. The inner function declares x as nonlocal, so its assignment changes outer's x. Outer calls inner and returns x. We print that result next to the module level x. Then counter starts at zero, and bump declares counter as global, so it adds one to the module variable.

## Slide 5 · Code walkthrough (2/2) · 2:02–2:31

On this page we call bump twice, so the global counter goes up to two, and we print it. The last line prints the length of a small list. We never defined len ourselves. Python did not find it in the local, enclosing or global scopes, so it found it in the built in scope.

## Slide 6 · Run it: the output · 2:31–2:55

Now let's run it. Here's what Python prints. Changed by inner, because nonlocal changed the enclosing variable, next to the word global, because the module level x was never touched. Then two, from the two bumps. And two again, the length of the list.

## Slide 7 · Tips and good habits · 2:55–3:24

A likely follow-up is nonlocal versus global. Nonlocal changes a variable in the enclosing function, and global changes a module level one. Also know why adding one to an outside variable, without either keyword, raises an UnboundLocalError. And to say it in one line: Python searches local, then enclosing, then global, then built in.

## Slide 8 · Remember this · 3:24–3:46

If you remember one thing from this lecture, make it this. Python looks up names in the order local, enclosing, global, then built in. And assigning inside a function makes a name local, unless you use nonlocal or global.

## Slide 9 · Lab time · 3:46–5:01

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Predict the lookup: Set name to the string module. Write show, which prints name without assigning it, and shadow, which sets name to local and prints it. Call show, then shadow, then print name. Predict the output first. Exercise 2, The UnboundLocalError trap: Set hits to zero. Write a function called broken that adds one to hits, with no global line. Call it inside a try block, catch the exception, and print its type name. Predict the error first. Exercise 3, A counter with nonlocal: Write make counter. It sets count to zero and returns an inner function called step, which uses nonlocal to add one to count and return it. Make a step function from make counter, and print three calls on one line. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:01–5:23

Great work. In this lecture you learned to name the four scopes Python searches in order, change an enclosing variable with nonlocal and change a module variable with global. Next up: Sorting with Key Functions. See you there.
