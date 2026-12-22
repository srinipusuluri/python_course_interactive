# Lecture 54: What Is a Metaclass?

**Section 6: Interview Q&A: Complex**  ·  Video length 4:56  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 54: What Is a Metaclass?. Metaclasses sound like deep magic, but the core idea fits in one sentence. Knowing it shows an interviewer that you understand how Python builds classes.

## Slide 2 · What you'll learn · 0:19–0:39

By the end of this lecture you'll be able to: explain that a metaclass is the class of a class, create a class dynamically with type and write a metaclass that customizes new classes.

## Slide 3 · The big idea · 0:39–1:31

Here's the interview question: what is a metaclass? Here's the answer. In Python, classes are objects too, and a metaclass is the class of a class. By default, that metaclass is type. Metaclasses let you customize how classes are created, for example to register plugins or enforce rules. They are powerful, but you rarely need them. The key points: classes are objects, and their class is a metaclass. The default metaclass is type. Calling type with a name, a tuple of bases and a namespace builds a class at runtime. And simpler tools, like class decorators or the init subclass hook, often do the job.

## Slide 4 · Code walkthrough · 1:31–2:11

Let's look at the code. First we build a class called Dog without a class statement. We call type with the name, a tuple of base classes, and a dictionary holding a sound and a speak function. We print what a Dog says, and the name of Dog's own type, which is type. Next, Meta inherits from type. Its new method adds a registered attribute to every class it builds. Plugin uses Meta, so Plugin dot registered is True.

## Slide 5 · Run it: the output · 2:11–2:33

Now let's run it. Here's what Python prints. First, Woof, from the Dog class we built with type, followed by the word type, because type is Dog's metaclass. Then True, because the metaclass quietly added the registered attribute to Plugin.

## Slide 6 · Tips and good habits · 2:33–3:00

A likely follow-up: show how type can build a class at runtime, given a name, a tuple of bases and a namespace. That proves type is the default metaclass behind every class. And to say it in one line: a metaclass builds classes the way a class builds objects.

## Slide 7 · Remember this · 3:00–3:20

If you remember one thing from this lecture, make it this. Classes are objects too. A metaclass is the class of a class. By default it's type, and it controls how new classes are created.

## Slide 8 · Lab time · 3:20–4:34

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Classes are objects: Define an empty class called Cat. Predict, then print the name of the type of Cat, the name of the type of a Cat object, and whether Cat is an instance of type, each on its own line. Exercise 2, Build a class with type: Use type to create a class called Point with an x of one, a y of two, and a method called total that returns x plus y. Print the total of a new Point, and the name of the class. Exercise 3, A registry metaclass: Write a metaclass called Registry whose new method adds the name of each new class to a list called registry. Create classes Alpha and Beta with it, then print the list. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:34–4:56

Great work. In this lecture you learned to explain that a metaclass is the class of a class, create a class dynamically with type and write a metaclass that customizes new classes. Next up: Descriptors and Property. See you there.
