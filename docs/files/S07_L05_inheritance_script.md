# Lecture 5: Inheritance

**Section 07: Object-Oriented Python**  ·  Video length 3:50  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 5: Inheritance. Many classes share the same basic behavior. Inheritance lets a child class reuse everything its parent already does and then add its own skills.

## Slide 2 · What you'll learn · 0:18–0:39

By the end of this lecture you'll be able to: create a child class that inherits from a parent, call inherited methods on a child object and add new methods and override existing ones.

## Slide 3 · The big idea · 0:39–1:08

Inheritance lets a child class reuse and extend a parent class. The child can use inherited attributes and methods, add new behavior, or override a method. Here are the key points. class Dog(Animal): inherits Animal. Children get the parent's methods. Children can add their own methods. Use it for a real is-a relationship.

## Slide 4 · Code walkthrough · 1:08–1:40

Let's look at the code. Animal is the parent class, with one method called speak that prints some sound. Dog is the child class. Animal in its parentheses means Dog inherits from Animal. Dog adds its own method, bark. We create a Dog object, then call speak, which Dog got from Animal, and bark, which Dog defined itself.

## Slide 5 · Run it: the output · 1:40–2:00

Now let's run it. Here's what Python prints. Take a look at the output, and notice: speak() worked on a Dog though Dog never defined it. bark() printed Woof! from the child class.

## Slide 6 · Tips and good habits · 2:00–2:21

A quick tip: Use inheritance for a genuine 'is-a' relationship. Prefer composition when objects simply work together. And a good habit to build: A child class inherits from the class named in its parentheses.

## Slide 7 · Remember this · 2:21–2:35

If you remember one thing from this lecture, make it this. Inheritance shares and specializes behavior across related classes.

## Slide 8 · Lab time · 2:35–3:27

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Inherit a method: Write a class Car that inherits from Vehicle with no extra code. Create a Car and call its move() method. Exercise 2, Add a method: Write Bird inheriting from Animal and add a fly() method that prints Flapping. Create a Bird and call eat() then fly(). Exercise 3, Override and super: Write Manager inheriting from Employee. Override info() to return the parent's info plus " (manager)" using super(). Print Manager("Ana").info(). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:27–3:50

Great work. In this lecture you learned to create a child class that inherits from a parent, call inherited methods on a child object and add new methods and override existing ones. Next up: Polymorphism. See you there.
