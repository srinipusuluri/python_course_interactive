# Lecture 8: Abstraction with Abstract Classes

**Section 07: Object-Oriented Python**  ·  Video length 3:47  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 8: Abstraction with Abstract Classes. Large programs need clear rules about what each part must do. Abstraction defines those rules and hides the details of how each class does the work.

## Slide 2 · What you'll learn · 0:21–0:40

By the end of this lecture you'll be able to: create an abstract base class with ABC, mark required methods with @abstractmethod and build concrete subclasses that fulfil the contract.

## Slide 3 · The big idea · 0:40–1:07

Abstraction exposes the essential operations while hiding implementation details. Python's abc module provides ABC and abstractmethod for defining abstract base classes. Here are the key points. from abc import ABC, abstractmethod. @abstractmethod marks a required method. An abstract class can't be created. Subclasses must implement the method.

## Slide 4 · Code walkthrough · 1:07–1:41

Let's look at the code. We import ABC and abstractmethod from the abc module. Shape inherits from ABC, and its area method is marked abstract, so it only says every shape must have an area. Square inherits from Shape. Its init method stores the side, and its area method returns side squared. We create a square with side 4 and print its area.

## Slide 5 · Run it: the output · 1:41–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The area of a 4 by 4 square printed as 16. Square(4) worked because Square implements area().

## Slide 6 · Tips and good habits · 2:01–2:20

A quick tip: An abstract base class cannot be instantiated until its abstract methods are implemented. And a good habit to build: Abstract methods establish a contract for concrete subclasses.

## Slide 7 · Remember this · 2:20–2:36

If you remember one thing from this lecture, make it this. Abstraction defines what an object must do without prescribing every implementation detail.

## Slide 8 · Lab time · 2:36–3:25

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, A concrete Circle: Write Circle inheriting from Shape with an area() that returns 3 * r * r. Print Circle(2).area(). Exercise 2, Blocked instance: Try to create Animal() inside try, catch the TypeError, and print Cannot create Animal. Then print Cow().sound(). Exercise 3, Payment contract: Write Card and Cash subclasses of Payment. Card.pay(x) returns "Card paid x", Cash.pay(x) returns "Cash paid x". Loop over both and print pay(20). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:25–3:47

Great work. In this lecture you learned to create an abstract base class with ABC, mark required methods with @abstractmethod and build concrete subclasses that fulfil the contract. Next up: Class Methods with @classmethod. See you there.
