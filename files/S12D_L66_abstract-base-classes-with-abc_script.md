# Lecture 66: Abstract Base Classes with abc

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 3:48  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 66: Abstract Base Classes with abc. When many classes must follow the same rules, write the rules down. An abstract base class is a contract that every subclass has to fulfil.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: create an abstract base class with abc.ABC, force subclasses to implement methods with @abstractmethod and share ready-made helper methods inside an abstract class.

## Slide 3 · The big idea · 0:41–1:09

An abstract base class (ABC) defines methods that every subclass must implement. You cannot create an object from the abstract class itself. Here are the key points. Inherit from ABC to define a contract. @abstractmethod marks required methods. An abstract class cannot be created. Missing methods raise a TypeError.

## Slide 4 · Code walkthrough · 1:09–1:49

Let's look at the code. We import ABC and abstractmethod from the abc module. Shape inherits from ABC, and its area method is marked with the abstractmethod decorator, so it only names the method. Rectangle inherits from Shape, stores a width and a height, and provides a real area method. A three by four rectangle gives 12. Then we try to create a Shape directly. Python refuses with a type error, and we print its message.

## Slide 5 · Run it: the output · 1:49–2:07

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Rectangle(3, 4).area() printed 12. The error names the missing abstract method area.

## Slide 6 · Tips and good habits · 2:07–2:24

A quick tip: Use ABCs to define a clear contract for plug-in style code. And a good habit to build: @abstractmethod forces subclasses to provide that method.

## Slide 7 · Remember this · 2:24–2:40

If you remember one thing from this lecture, make it this. An abstract base class (ABC) defines methods that every subclass must implement.

## Slide 8 · Lab time · 2:40–3:25

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Fulfil the contract: Write Square(Shape) that stores side and implements area() as side times side. Print Square(5).area(). Exercise 2, Forgot a method: Try to create Triangle(). Catch the TypeError and print "cannot create Triangle", then print sorted(Triangle.__abstractmethods__). Exercise 3, Template method: Write SalesReport with body() returning "Sales: 120" and TeamReport with body() returning "Team: 5". Print render() for each. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:25–3:48

Great work. In this lecture you learned to create an abstract base class with abc.ABC, force subclasses to implement methods with @abstractmethod and share ready-made helper methods inside an abstract class. Next up: Static Methods with @staticmethod. See you there.
