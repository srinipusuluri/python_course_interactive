# Lecture 81: Design Patterns: Factory and Singleton

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:07  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 81: Design Patterns: Factory and Singleton. Many coding problems have been solved before. Design patterns are those proven solutions, and Factory and Singleton are two that you will meet often.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: create objects through a single Factory function, guarantee one shared instance with a Singleton and decide when a pattern truly simplifies your code.

## Slide 3 · The big idea · 0:40–1:09

Design patterns are proven solutions to common design problems. A Factory creates objects without exposing the creation logic, and a Singleton makes sure only one instance exists. Here are the key points. Factory: one place picks the class. Singleton: only one instance ever. __new__ controls object creation. Use patterns only when they help.

## Slide 4 · Code walkthrough · 1:09–1:50

Let's look at the code. Dog and Cat each have a speak method. animal factory looks up the class for the kind we ask for and creates it, so callers never touch the classes directly. Asking for a cat gives Meow. Settings is a Singleton. Its double underscore new method creates the instance only once, then returns that same object every time. So setting debug on a also changes b, because a and b are one object.

## Slide 5 · Run it: the output · 1:50–2:10

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The factory made a Cat, which said Meow. a is b printed True: one shared object.

## Slide 6 · Tips and good habits · 2:10–2:32

A quick tip: Use patterns when they simplify code; do not add them just for show. And a good habit to build: Factory = one place that decides which class to create; Singleton = one shared instance.

## Slide 7 · Remember this · 2:32–2:46

If you remember one thing from this lecture, make it this. Design patterns are proven solutions to common design problems.

## Slide 8 · Lab time · 2:46–3:44

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Shape factory: Write shape_factory(kind) that uses a dictionary to return a new Circle or Square. Print describe() for "square" and then for "circle". Exercise 2, Singleton logger: Write a Logger singleton whose __new__ creates a messages list only once. Log "start" through one Logger() and "stop" through another, then print messages and a is b. Exercise 3, Factory with a guard: Write notifier_factory(kind) that raises ValueError("Unknown kind: " + kind) for unknown kinds. Send "hi" by email and sms, then try "fax" and print the error. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:44–4:07

Great work. In this lecture you learned to create objects through a single Factory function, guarantee one shared instance with a Singleton and decide when a pattern truly simplifies your code. Next up: Dependency Injection. See you there.
