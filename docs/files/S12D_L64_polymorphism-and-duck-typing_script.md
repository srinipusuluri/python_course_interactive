# Lecture 64: Polymorphism and Duck Typing

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 4:00  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 64: Polymorphism and Duck Typing. Good code should not care exactly which object it gets. With polymorphism, one function works with many classes, as long as they share the same method.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: design unrelated classes that share one method name, write one function that works with any matching object and use duck typing instead of checking an object's type.

## Slide 3 · The big idea · 0:43–1:13

Different classes can offer the same method name, so one piece of code works with all of them. In Python this works by behavior (duck typing), not by type. Here are the key points. Same method name, different behavior. Duck typing: behavior matters, not type. No shared parent class is required. Avoid long if-isinstance chains.

## Slide 4 · Code walkthrough · 1:13–1:50

Let's look at the code. Card, PayPal and Cash are three unrelated classes, but each one has a pay method that takes an amount. The checkout function does not check what kind of object it gets. It simply calls pay and prints the result. The loop creates one object of each class and passes it to checkout with an amount of 25. Each object answers in its own way.

## Slide 5 · Run it: the output · 1:50–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The same checkout() call printed three messages. Each line came from a different class's pay().

## Slide 6 · Tips and good habits · 2:09–2:27

A quick tip: If it has the method you need, Python does not care what class it is. And a good habit to build: Same call, different behavior.

## Slide 7 · Remember this · 2:27–2:45

If you remember one thing from this lecture, make it this. Different classes can offer the same method name, so one piece of code works with all of them.

## Slide 8 · Lab time · 2:45–3:35

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Speaking animals: Write Dog and Cat classes with a speak() method returning "Woof" and "Meow". Loop over [Dog(), Cat()] and print each speak() result. Exercise 2, Total area: Write total_area(shapes) that adds up shape.area() for every shape, without checking types. Print total_area([Square(3), Rect(2, 5)]). Exercise 3, Any writer works: Write ListWriter whose write(text) appends to self.lines, and shout(writer, text) that calls writer.write(text.upper()). Shout into io.StringIO() and a ListWriter; print both. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:35–4:00

Great work. In this lecture you learned to design unrelated classes that share one method name, write one function that works with any matching object and use duck typing instead of checking an object's type. Next up: Encapsulation and Name Mangling. See you there.
