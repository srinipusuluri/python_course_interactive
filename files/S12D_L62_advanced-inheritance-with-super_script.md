# Lecture 62: Advanced Inheritance with super()

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 3:56  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 62: Advanced Inheritance with super(). Real projects build whole families of classes. With super, a child class reuses its parent's setup and methods, then adds its own features on top.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: call the parent's setup with super().__init__(), extend a parent method instead of rewriting it and check class links with isinstance() and issubclass().

## Slide 3 · The big idea · 0:40–1:08

A child class can extend a parent and call the parent's code with super(). Use it to share behavior while adding specialised features. Here are the key points. super() reaches the parent's methods. Call super().__init__() before new setup. Override a method, then extend it. isinstance() also matches parent classes.

## Slide 4 · Code walkthrough · 1:08–1:49

Let's look at the code. Employee is the parent class. Its init method stores a name and a salary, and describe builds a short sentence. Manager inherits from Employee. Its init method calls super, then init, to reuse the parent's setup, and then adds a team. Manager also overrides describe, but instead of rewriting it, it calls the parent's describe through super and adds the team size. Finally, isinstance confirms that a Manager is also an Employee.

## Slide 5 · Run it: the output · 1:49–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Manager's text starts with the parent's sentence. isinstance(m, Employee) is True for a Manager.

## Slide 6 · Tips and good habits · 2:08–2:24

A quick tip: Prefer super().__init__(...) over repeating the parent's setup. And a good habit to build: super() runs the parent's version of a method.

## Slide 7 · Remember this · 2:24–2:41

If you remember one thing from this lecture, make it this. A child class can extend a parent and call the parent's code with super().

## Slide 8 · Lab time · 2:41–3:33

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Reuse parent setup: Write Dog(Animal) whose __init__ takes name and breed, calls super().__init__(name) and stores breed. Print "Rex is a Beagle" from a Dog object. Exercise 2, Extend a method: Write ElectricCar(Vehicle) with a battery size. Its info() adds ", 75 kWh battery" to super().info(). Print ElectricCar(4, 75).info() and issubclass(ElectricCar, Vehicle). Exercise 3, Three-level chain: Write Middle(Base) and Top(Middle). Each __init__ calls super().__init__() and then appends its own class name to self.steps. Print Top().steps. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:33–3:56

Great work. In this lecture you learned to call the parent's setup with super().__init__(), extend a parent method instead of rewriting it and check class links with isinstance() and issubclass(). Next up: Multiple Inheritance and the MRO. See you there.
