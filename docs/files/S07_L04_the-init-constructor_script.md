# Lecture 4: The __init__ Constructor

**Section 07: Object-Oriented Python**  ·  Video length 3:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 4: The __init__ Constructor. Setting attributes one by one after creating an object is slow and easy to forget. The init method sets up every new object the moment it is made.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: write an __init__ method that takes starting values, store values on the object with self.attribute and create objects by passing arguments to the class.

## Slide 3 · The big idea · 0:42–1:12

__init__ is the initializer method Python calls after creating a new instance. It commonly assigns starting values to the object's attributes. The first parameter is conventionally named self. Here are the key points. __init__ runs when an object is made. self means the current object. self.name = name saves a value. Student("Maya", 16) passes arguments.

## Slide 4 · Code walkthrough · 1:12–1:46

Let's look at the code. The Student class has an init method with three parameters: self, name and age. Self is the new object itself. Inside, self dot name stores the name on that object, and self dot age stores the age. Then Student is called with Maya and 16, which runs the init method for us. The print line shows both values.

## Slide 5 · Run it: the output · 1:46–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Maya and 16 came from the arguments we passed. We never called __init__ ourselves.

## Slide 6 · Tips and good habits · 2:05–2:22

A quick tip: Strictly speaking, __new__ creates the instance; __init__ initializes it. And a good habit to build: Use self.attribute to store data on the current object.

## Slide 7 · Remember this · 2:22–2:37

If you remember one thing from this lecture, make it this. The initializer sets up an object when it is created.

## Slide 8 · Lab time · 2:37–3:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Point setup: Write a Point class whose __init__ stores x and y. Create Point(3, 4) and print its x and y on one line. Exercise 2, Default values: Write a Player class whose __init__ takes name and level with a default of 1. Print name and level for Player("Zoe") and Player("Sam", 5). Exercise 3, Computed attribute: Write a Rectangle class whose __init__ stores width and height and also saves self.area. Print the area of Rectangle(6, 7). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:30–3:53

Great work. In this lecture you learned to write an __init__ method that takes starting values, store values on the object with self.attribute and create objects by passing arguments to the class. Next up: Inheritance. See you there.
