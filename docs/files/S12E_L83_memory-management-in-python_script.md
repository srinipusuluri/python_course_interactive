# Lecture 83: Memory Management in Python

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:18  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 83: Memory Management in Python. Python cleans up memory for you, but knowing how it works helps you avoid surprising bugs. The key idea is that variables are names that point at objects.

## Slide 2 · What you'll learn · 0:22–0:44

By the end of this lecture you'll be able to: explain how two names can refer to one object, make independent copies of nested data with deepcopy and use weak references to see objects being freed.

## Slide 3 · The big idea · 0:44–1:19

Python frees objects automatically when nothing refers to them (reference counting), and the garbage collector also cleans up reference cycles. Variables are references, so two names can point to the same object. Here are the key points. b = a adds a name, it does not copy. is checks if two names share one object. copy.deepcopy copies nested data too. Unreferenced objects are freed for you.

## Slide 4 · Code walkthrough · 1:19–1:59

Let's look at the code. b equals a gives the same list a second name, so appending through b also changes a, and a is b is True. deepcopy makes an independent copy, so adding five to c leaves a alone. Next we make a Node and a weak reference to it. A weak reference does not keep the object alive. After we delete n and run the garbage collector, the weak reference returns None.

## Slide 5 · Run it: the output · 1:59–2:19

Now let's run it. Here's what Python prints. Take a look at the output, and notice: a changed too when we appended 4 through b. ref() gave None once n was deleted.

## Slide 6 · Tips and good habits · 2:19–2:37

A quick tip: Use copy.deepcopy for an independent copy of nested data. And a good habit to build: Names are labels attached to objects, not boxes holding values.

## Slide 7 · Remember this · 2:37–2:56

If you remember one thing from this lecture, make it this. Python frees objects automatically when nothing refers to them (reference counting), and the garbage collector also cleans up reference cycles.

## Slide 8 · Lab time · 2:56–3:54

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Shared or copied: Make alias = colors and backup = colors.copy(). Append "blue" through alias. Print colors, backup, then alias is colors and backup is colors. Exercise 2, Shallow vs deep: Make shallow = copy.copy(teams) and deep = copy.deepcopy(teams). Append "Cy" to teams["a"], then print shallow["a"] and deep["a"]. Exercise 3, Clean up a cycle: With gc turned off, make two Nodes that point at each other and a weakref to one. Delete both names and print whether it is alive, then run gc.collect() and check again. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:54–4:18

Great work. In this lecture you learned to explain how two names can refer to one object, make independent copies of nested data with deepcopy and use weak references to see objects being freed. Next up: Profiling and Optimization. See you there.
