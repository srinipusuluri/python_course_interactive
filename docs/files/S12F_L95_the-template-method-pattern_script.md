# Lecture 95: The Template Method Pattern

**Section 12F: Design Patterns**  ·  Video length 4:07  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 95: The Template Method Pattern. Many tasks share the same outline but differ in the details. The Template Method pattern fixes the order in a parent class and lets child classes fill in the steps.

## Slide 2 · What you'll learn · 0:23–0:46

By the end of this lecture you'll be able to: explain how a template method fixes the order of steps, mark a required step with abstractmethod from abc and fill in the steps in subclasses without changing order.

## Slide 3 · The big idea · 0:46–1:14

Template Method is a behavioral pattern where a parent class fixes the order of the steps and child classes fill in the details. Here are the key points. Parent class fixes the order of steps. Subclasses fill in the details. @abstractmethod forces a step. Change the steps, not the order.

## Slide 4 · Code walkthrough · 1:14–1:50

Let's look at the code. Report is an abstract base class. Its build method is the template. It prints a header, then the body, then a footer, always in that order. The body method is marked abstract, so every subclass must supply it. SalesReport returns a sales line and StaffReport returns a staff line. Calling build on each one prints the same outline with a different middle.

## Slide 5 · Run it: the output · 1:50–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Both reports share the same header and footer. Only the middle line differs between them.

## Slide 6 · Tips and good habits · 2:09–2:26

A quick tip: Use it when several tasks share the same outline. And a good habit to build: Change the steps in subclasses, not the order.

## Slide 7 · Remember this · 2:26–2:47

If you remember one thing from this lecture, make it this. Template Method is a behavioral pattern where a parent class fixes the order of the steps and child classes fill in the details.

## Slide 8 · Lab time · 2:47–3:38

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Fill one step: Write a WeatherReport subclass whose body() returns "Sunny, 30 C". Call build() on it. Exercise 2, Missing step: Make Recipe abstract with an abstract method ingredients(). Try to create Toast, which skips that step, and print the name of the error type you catch. Exercise 3, Two-step template: Write Drink.make() that prints "Boil water", then self.brew(), then self.extra(). Make Tea and Coffee subclasses and call make() on each. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:38–4:07

Great work. In this lecture you learned to explain how a template method fixes the order of steps, mark a required step with abstractmethod from abc and fill in the steps in subclasses without changing order. And that's the end of Python Advanced. Congratulations on finishing the course. Keep building, and keep practicing.
