# Lecture 2: Classes: Blueprints for Objects

**Section 07: Object-Oriented Python**  ·  Video length 3:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 2: Classes: Blueprints for Objects. Real programs model things like students, accounts and orders. A class lets you describe such a thing once and reuse that design everywhere.

## Slide 2 · What you'll learn · 0:19–0:40

By the end of this lecture you'll be able to: define a class with the class keyword, add class attributes that every object shares and create an object and read its attributes with a dot.

## Slide 3 · The big idea · 0:40–1:08

A class is a blueprint for creating objects. It groups data (attributes) and behavior (methods) into one reusable design. Define a class with the class keyword. Here are the key points. class Student: starts a blueprint. Class names use CapWords. Student() creates a new object. Read attributes with obj.name.

## Slide 4 · Code walkthrough · 1:08–1:40

Let's look at the code. The class keyword starts a blueprint called Student. Inside it, three class attributes are set: school, name and age. Next, Student with empty parentheses creates an object, and we store it in student1. Finally, three print calls read the attributes with a dot, so we see the school, the name and the age.

## Slide 5 · Run it: the output · 1:40–1:59

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Each attribute prints on its own line. The object got its values from the class.

## Slide 6 · Tips and good habits · 1:59–2:19

A quick tip: Class names conventionally use CapWords, such as Student or BankAccount. And a good habit to build: A class is the blueprint; an object is an instance created from it.

## Slide 7 · Remember this · 2:19–2:33

If you remember one thing from this lecture, make it this. A class describes the structure and behavior of objects.

## Slide 8 · Lab time · 2:33–3:28

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, A Book blueprint: Write a class Book with class attributes title = "Dune" and pages = 412. Create an object and print its title and pages on one line. Exercise 2, Shared attribute: Create two Car objects from the class below and print each one's wheels. Then print whether both values are equal. Exercise 3, Class vs object: Create an object p from Planet. Print type(p).__name__, then print a line in the format Earth has 1 moon(s) using p's attributes. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:28–3:53

Great work. In this lecture you learned to define a class with the class keyword, add class attributes that every object shares and create an object and read its attributes with a dot. Next up: Objects: Instances of a Class. See you there.
