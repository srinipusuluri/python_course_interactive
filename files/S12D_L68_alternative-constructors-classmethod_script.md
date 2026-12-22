# Lecture 68: Alternative Constructors: @classmethod

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 3:57  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 68: Alternative Constructors: @classmethod. Data does not always arrive in the shape your constructor expects. Class methods give you extra, clearly named ways to build objects.

## Slide 2 · What you'll learn · 0:18–0:38

By the end of this lecture you'll be able to: write alternative constructors with @classmethod, return cls(...) so subclasses get their own type and keep class-level data such as counters through cls.

## Slide 3 · The big idea · 0:38–1:07

A class method receives the class (cls) as its first argument. It is mostly used for alternative constructors that create objects from different input formats. Here are the key points. The first parameter is cls, the class. Name them from_something by convention. return cls(...) builds the object. Subclasses inherit them automatically.

## Slide 4 · Code walkthrough · 1:07–1:48

Let's look at the code. Person has a normal init method that stores a name and an age. from string is a class method, so it receives the class as cls. It splits the text at the comma, cleans the name, turns the age into a number and returns cls with those values. from birth year works out the age from a year, using 2026 as the current year. Both methods build a Person, and both people are 16.

## Slide 5 · Run it: the output · 1:48–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Both lines printed an age of 16. Maya came from text, Leo from a birth year.

## Slide 6 · Tips and good habits · 2:08–2:24

A quick tip: cls lets subclasses create objects of their own type. And a good habit to build: @classmethod def from_x(cls, ...) returns cls(...).

## Slide 7 · Remember this · 2:24–2:39

If you remember one thing from this lecture, make it this. A class method receives the class (cls) as its first argument.

## Slide 8 · Lab time · 2:39–3:34

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, From a dictionary: Write Book(title, pages) with a class method from_dict(cls, data). Build one from {"title": "Dune", "pages": 412} and print its title and pages. Exercise 2, Count the robots: Write Robot with a class attribute count = 0 that __init__ increases by 1, and a class method how_many(cls) returning cls.count. Create 3 robots and print Robot.how_many(). Exercise 3, cls in a subclass: Write Square(Shape) with no new code. Print the class name of Shape.unit() and of Square.unit(), then print Square.unit().size. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:34–3:57

Great work. In this lecture you learned to write alternative constructors with @classmethod, return cls(...) so subclasses get their own type and keep class-level data such as counters through cls. Next up: Properties with Getters and Setters. See you there.
