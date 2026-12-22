# Lecture 9: Class Methods with @classmethod

**Section 07: Object-Oriented Python**  ·  Video length 3:47  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 9: Class Methods with @classmethod. Some actions belong to the whole class, not to one object. Class methods work with class-level data and make handy alternate constructors.

## Slide 2 · What you'll learn · 0:19–0:40

By the end of this lecture you'll be able to: write a class method with the @classmethod decorator, read and change class attributes through cls and build an alternate constructor with a class method.

## Slide 3 · The big idea · 0:40–1:10

A class method receives the class as its first argument, conventionally cls. Decorate it with @classmethod. It is useful for alternate constructors and behavior that operates on class-level data. Here are the key points. @classmethod goes above the def. The first parameter is cls. Call it on the class: Student.m(). Great for alternate constructors.

## Slide 4 · Code walkthrough · 1:10–1:43

Let's look at the code. Student has a class attribute called school, set to AI Academy. The change school method has the classmethod decorator, so its first parameter is cls, the class itself. It sets cls dot school to a new name. We call it on the class, not on an object, passing Python Academy. Then we print Student dot school.

## Slide 5 · Run it: the output · 1:43–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The school changed to Python Academy. No Student object was created at all.

## Slide 6 · Tips and good habits · 2:01–2:20

A quick tip: A static method receives neither self nor cls automatically. And a good habit to build: Use @classmethod when the method needs to read or change class-level state.

## Slide 7 · Remember this · 2:20–2:36

If you remember one thing from this lecture, make it this. A class method works with the class rather than one particular instance.

## Slide 8 · Lab time · 2:36–3:24

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count objects: Add a classmethod how_many(cls) to Robot that returns cls.count. Create three robots and print Robot.how_many(). Exercise 2, Change a class value: Add a classmethod set_rate(cls, rate) to Tax that updates cls.rate. Call Tax.set_rate(0.2), then print Tax.rate and Tax().rate. Exercise 3, Alternate constructor: Add a classmethod from_string(cls, text) that splits "Maya-16" on - and returns cls(name, int(age)). Print the name and age of the result. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:24–3:47

Great work. In this lecture you learned to write a class method with the @classmethod decorator, read and change class attributes through cls and build an alternate constructor with a class method. Next up: Instance Methods. See you there.
