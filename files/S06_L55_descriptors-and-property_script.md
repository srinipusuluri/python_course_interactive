# Lecture 55: Descriptors and Property

**Section 6: Interview Q&A: Complex**  ·  Video length 5:18  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 55: Descriptors and Property. Every time you use property, you are using a descriptor. Understanding them lets you explain Python's attribute magic and reuse validation across many classes.

## Slide 2 · What you'll learn · 0:18–0:38

By the end of this lecture you'll be able to: explain what a descriptor is and when Python calls it, build a reusable validating descriptor and use set name to learn the attribute's name.

## Slide 3 · The big idea · 0:38–1:26

Here's the interview question: how does property work inside, and what is a descriptor? Here's the answer. A descriptor is an object that defines a get method, and optionally set or delete methods, and is stored as a class attribute. Python calls those methods whenever the attribute is read or written. Property, classmethod, staticmethod and even normal methods are built with descriptors. The key points: a descriptor defines get, and maybe set or delete. It lives on the class. Many built in tools are descriptors. And one descriptor can reuse the same validation across many attributes.

## Slide 4 · Code walkthrough (1/2) · 1:26–2:03

Let's look at the code. Positive is a descriptor class. Its set name method remembers a private name, like underscore price. The get method reads the value from the object using that private name. The set method checks the value first. If it isn't above zero, it raises a ValueError. Otherwise it stores it. In Product, price is a Positive descriptor, so every assignment to price goes through the check too.

## Slide 5 · Code walkthrough (2/2) · 2:03–2:30

Next, we use it. We create a Product with a price of ten and print the price, which calls the get method. Then we try to set the price to minus one. The set method raises a ValueError, and the except block catches it and prints the error message.

## Slide 6 · Run it: the output · 2:30–2:50

Now let's run it. Here's what Python prints. First, ten, the price we stored. Then the error line: must be positive. The bad value never reached the object, because the descriptor checked it first.

## Slide 7 · Tips and good habits · 2:50–3:21

A likely follow-up is about the set name method. Python calls it when the class is created and passes the attribute's name, so the descriptor can store data under a matching private name. And to say it in one line: a descriptor is a class attribute that controls reading and writing, and property is the most common one.

## Slide 8 · Remember this · 3:21–3:43

If you remember one thing from this lecture, make it this. A descriptor is an object stored on a class that defines a get method, and optionally set or delete, to control attribute access. And property is one of them.

## Slide 9 · Lab time · 3:43–4:55

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, property is a descriptor: Use has attr to print whether property has a get method and a set method, on one line. Then define a plain function and print whether it has a get method too. Exercise 2, A constant descriptor: Write a descriptor called Constant whose get method always returns forty two. Put it on a class called Answer as the attribute value, then print value from a new Answer object. Exercise 3, Reuse the validation: Finish the NonEmpty descriptor so its set method raises a ValueError for an empty string. Use it for name and city on a User class. Print both fields of a new user, then set city to an empty string and print the error. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:55–5:18

Great work. In this lecture you learned to explain what a descriptor is and when Python calls it, build a reusable validating descriptor and use set name to learn the attribute's name. Next up: Garbage Collection in Python. See you there.
