# Lecture 85: The Singleton Pattern

**Section 12F: Design Patterns**  ·  Video length 4:03  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 85: The Singleton Pattern. Some things in a program should exist only once, like the app settings. The Singleton pattern makes sure every part of your code shares that one object.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: explain what the Singleton pattern guarantees, build a singleton by overriding the __new__ method and decide when a plain module is a simpler singleton.

## Slide 3 · The big idea · 0:42–1:09

Singleton is a creational pattern that makes sure a class has only one instance, shared by the whole program. Here are the key points. Singleton means one shared instance. __new__ runs before __init__. Store the object in a class attribute. a is b checks for the same object.

## Slide 4 · Code walkthrough · 1:09–1:46

Let's look at the code. The Settings class keeps a class attribute called underscore instance, which starts as None. The double underscore new method runs before init. The first time, it creates the object and sets the theme to dark. Every later call simply hands back that same stored object. So a and b are the same object. When we change the theme through a, b sees light too.

## Slide 5 · Run it: the output · 1:46–2:07

Now let's run it. Here's what Python prints. Take a look at the output, and notice: a is b prints True: both names share one object. b.theme shows light, the change made through a.

## Slide 6 · Tips and good habits · 2:07–2:25

A quick tip: Use it for one shared settings object or logger. And a good habit to build: In Python, a plain module is often the simplest singleton.

## Slide 7 · Remember this · 2:25–2:44

If you remember one thing from this lecture, make it this. Singleton is a creational pattern that makes sure a class has only one instance, shared by the whole program.

## Slide 8 · Lab time · 2:44–3:40

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, One logger: Finish Logger so it is a singleton using __new__. Create two Logger objects and print whether they are the same object. Exercise 2, Shared messages: Make Logger a singleton whose first creation sets messages = []. Add "start" through one object and "stop" through another, then print the messages list. Exercise 3, Count creations: Give Counter a class attribute created = 0 that __new__ increases only when it really makes a new object. Call Counter() three times, then print Counter.created. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:40–4:03

Great work. In this lecture you learned to explain what the Singleton pattern guarantees, build a singleton by overriding the __new__ method and decide when a plain module is a simpler singleton. Next up: The Factory Pattern. See you there.
