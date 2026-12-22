# Lecture 10: Instance Methods

**Section 07: Object-Oriented Python**  ·  Video length 3:46  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 10: Instance Methods. Objects don't just hold data, they do things. Instance methods are the actions an object performs using its own data.

## Slide 2 · What you'll learn · 0:17–0:37

By the end of this lecture you'll be able to: define an instance method that receives self, read an object's attributes inside a method and write methods that update the object's own state.

## Slide 3 · The big idea · 0:37–1:08

An instance method is defined inside a class and receives the current instance as self. It can read or update that object's attributes. This is the most common method type. Here are the key points. Instance methods take self first. Call them with obj.method(). self gives access to the object's data. The most common kind of method.

## Slide 4 · Code walkthrough · 1:08–1:40

Let's look at the code. Student has an init method that stores the name. Below it is an instance method called introduce. It takes self, so it can read self dot name, and it returns a sentence built with an f-string. We create a student named Maya, call introduce on that object, and print the sentence it returns.

## Slide 5 · Run it: the output · 1:40–2:00

Now let's run it. Here's what Python prints. Take a look at the output, and notice: introduce() used the name saved by __init__. We never passed self in; Python did it for us.

## Slide 6 · Tips and good habits · 2:00–2:19

A quick tip: Call an instance method through an object, such as student.introduce(). And a good habit to build: Use instance methods when behavior depends on an object's own data.

## Slide 7 · Remember this · 2:19–2:33

If you remember one thing from this lecture, make it this. Instance methods describe actions an object can perform.

## Slide 8 · Lab time · 2:33–3:23

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Say hello: Add an instance method greet(self) to Dog that returns "Rex says hi" using self.name. Print Dog("Rex").greet(). Exercise 2, Update state: Add increment(self) that adds 1 to self.value. Call it three times on one Counter, then print counter.value. Exercise 3, Shopping cart: Add add(self, price) that appends to self.items and total(self) that returns the sum. Add 4 and 6, then print the total and the number of items. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:23–3:46

Great work. In this lecture you learned to define an instance method that receives self, read an object's attributes inside a method and write methods that update the object's own state. Next up: Opening and Reading Files. See you there.
