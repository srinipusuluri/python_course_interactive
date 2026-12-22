# Lecture 3: Objects: Instances of a Class

**Section 07: Object-Oriented Python**  ·  Video length 3:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 3: Objects: Instances of a Class. One class can produce many objects. Each object keeps its own data, so Maya and Arun can share a design but still be different people.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: create several objects from the same class, give each object its own attribute values and explain how an object differs from its class.

## Slide 3 · The big idea · 0:41–1:12

An object is an instance of a class. Each object can hold its own attribute values and use the methods defined by its class. Here are the key points. An object is an instance of a class. Call the class again for a new object. obj.name = value sets an attribute. Each object keeps its own state.

## Slide 4 · Code walkthrough · 1:12–1:44

Let's look at the code. The Student class is empty, so its body is just pass. We call Student twice to make two separate objects, student1 and student2. Then we attach a name and an age to each object with a dot. The last two lines print each student's name and age, and every object shows its own values.

## Slide 5 · Run it: the output · 1:44–2:03

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Maya and Arun print different ages. Both objects came from the same empty class.

## Slide 6 · Tips and good habits · 2:03–2:19

A quick tip: You can create many objects from one class. And a good habit to build: Each instance can have its own state.

## Slide 7 · Remember this · 2:19–2:33

If you remember one thing from this lecture, make it this. Objects are the actual instances your program works with.

## Slide 8 · Lab time · 2:33–3:31

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Two pets: Create two Pet objects. Give the first the name "Rex" and the second the name "Milo", then print both names on one line. Exercise 2, Separate objects: Create two Box objects a and b. Set a.size = 3 and b.size = 5. Print a is b, then print a.size + b.size. Exercise 3, Objects in a list: Loop over names to build a list of City objects, each with a name attribute. Then loop over the list and print each city's name in upper case. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:31–3:54

Great work. In this lecture you learned to create several objects from the same class, give each object its own attribute values and explain how an object differs from its class. Next up: The __init__ Constructor. See you there.
