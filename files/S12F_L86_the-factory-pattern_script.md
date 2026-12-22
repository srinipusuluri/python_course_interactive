# Lecture 86: The Factory Pattern

**Section 12F: Design Patterns**  ·  Video length 4:08  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 86: The Factory Pattern. When the kind of object you need depends on input or settings, a Factory picks the right class for you. Callers just ask for what they want.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: explain how a factory hides class names from callers, map names to classes with a dictionary-based factory and handle unknown types with a clear ValueError.

## Slide 3 · The big idea · 0:42–1:11

Factory is a creational pattern where one function or method decides which class to create, so callers do not need to know the class names. Here are the key points. One function decides which class to build. A dict maps names to classes. choices[kind]() creates the object. Raise ValueError for unknown kinds.

## Slide 4 · Code walkthrough · 1:11–1:51

Let's look at the code. Email and SMS both have a send method that returns a message. The create notifier function is the factory. It keeps a dictionary that maps the word email to the Email class and sms to the SMS class. If the kind is unknown, it raises a ValueError. Otherwise it looks up the class and calls it to make an object. The loop asks for each kind and sends the same text.

## Slide 5 · Run it: the output · 1:51–2:11

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Each line starts with the notifier type. The message text is the same for both notifiers.

## Slide 6 · Tips and good habits · 2:11–2:31

A quick tip: Use it when the type to create depends on input or configuration. And a good habit to build: Add a new type by adding one entry to the factory.

## Slide 7 · Remember this · 2:31–2:53

If you remember one thing from this lecture, make it this. Factory is a creational pattern where one function or method decides which class to create, so callers do not need to know the class names.

## Slide 8 · Lab time · 2:53–3:44

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Shape factory: Write make_shape(kind) that returns a Circle or Square object from a dict. Print make_shape("square").name(). Exercise 2, Unknown kind: Write make_shape(kind) that raises ValueError("Unknown shape: <kind>") for kinds not in the dict. Call it with "triangle", catch the error and print it. Exercise 3, Add a new type: Add a Push class whose send returns "Push: <text>" and register it in the factory. Loop over ["email", "push"] and print each send("Hi"). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:44–4:08

Great work. In this lecture you learned to explain how a factory hides class names from callers, map names to classes with a dictionary-based factory and handle unknown types with a clear ValueError. Next up: The Builder Pattern. See you there.
