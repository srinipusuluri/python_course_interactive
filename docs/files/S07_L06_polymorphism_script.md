# Lecture 6: Polymorphism

**Section 07: Object-Oriented Python**  ·  Video length 3:55  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 6: Polymorphism. What if one line of code could work with many kinds of objects? Polymorphism lets different classes answer the same method call in their own way.

## Slide 2 · What you'll learn · 0:19–0:42

By the end of this lecture you'll be able to: give different classes a method with the same name, call one method on a mix of objects in a loop and use overriding to change behavior in child classes.

## Slide 3 · The big idea · 0:42–1:13

Polymorphism means different object types can respond to the same method call in their own way. Python often supports this through method overriding and duck typing. Here are the key points. Same method name, different behavior. A loop can treat objects alike. Python cares what an object can do. Overriding is one way to get it.

## Slide 4 · Code walkthrough · 1:13–1:46

Let's look at the code. Cat and Dog are two separate classes, and both have a method named speak. Cat's speak returns Meow, and Dog's speak returns Woof. The for loop goes through a list holding one Cat object and one Dog object. On each pass it calls speak and prints the result, without checking which kind of animal it has.

## Slide 5 · Run it: the output · 1:46–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The same call animal.speak() gave two answers. Meow printed first because Cat came first.

## Slide 6 · Tips and good habits · 2:05–2:25

A quick tip: The same instruction can produce behavior appropriate to each object's type. And a good habit to build: Focus on the behavior an object provides, not only its class name.

## Slide 7 · Remember this · 2:25–2:39

If you remember one thing from this lecture, make it this. Polymorphism lets different classes share a common interface.

## Slide 8 · Lab time · 2:39–3:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Shapes that draw: Write a Square class whose draw() returns "Drawing a square". Then loop over [Circle(), Square()] and print each draw(). Exercise 2, Override in children: Write Car and Bike inheriting from Vehicle. Override wheels() to return 4 and 2. Loop over one of each and print the class name and wheels. Exercise 3, Duck typing: Write a function total_area(shapes) that adds up area() of every shape. Print total_area([Sq(2), Rect(3, 4)]). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:30–3:55

Great work. In this lecture you learned to give different classes a method with the same name, call one method on a mix of objects in a loop and use overriding to change behavior in child classes. Next up: Encapsulation. See you there.
