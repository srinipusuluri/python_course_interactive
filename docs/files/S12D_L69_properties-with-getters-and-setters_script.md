# Lecture 69: Properties with Getters and Setters

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 4:06  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 69: Properties with Getters and Setters. Properties let you add checks and calculations behind a plain attribute. Callers keep the simple attribute style, while your class quietly guards every change.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: turn a method into a read-only attribute with @property, validate assignments with a @name.setter method and compute values on demand from stored data.

## Slide 3 · The big idea · 0:40–1:07

@property turns a method into an attribute you read without parentheses. A setter lets you validate values when they are assigned. Here are the key points. @property: read it with no parentheses. @x.setter runs on obj.x = value. Keep the real value in self._x. No setter means read-only.

## Slide 4 · Code walkthrough · 1:07–1:48

Let's look at the code. Temperature has a property called celsius. The getter returns the value stored in underscore celsius. The setter runs whenever celsius is assigned, even inside the init method, and it rejects anything colder than absolute zero. fahrenheit is a read-only property, worked out each time we read it. Twenty five Celsius gives 77. After setting celsius to 100, fahrenheit gives 212. Setting minus 500 raises a value error, which we catch and print.

## Slide 5 · Run it: the output · 1:48–2:06

Now let's run it. Here's what Python prints. Take a look at the output, and notice: fahrenheit was recalculated after celsius changed. The setter blocked -500 with a ValueError.

## Slide 6 · Tips and good habits · 2:06–2:26

A quick tip: Properties let you add rules later without changing how callers use the class. And a good habit to build: Reading obj.value calls the getter; obj.value = x calls the setter.

## Slide 7 · Remember this · 2:26–2:41

If you remember one thing from this lecture, make it this. @property turns a method into an attribute you read without parentheses.

## Slide 8 · Lab time · 2:41–3:42

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Read-only area: Write Rectangle(w, h) with a read-only area property. Print Rectangle(3, 4).area, then try r.area = 5, catch AttributeError and print "area is read-only". Exercise 2, Validate an age: Write Person with an age property whose setter raises ValueError("Age cannot be negative"). Set 30 and print it, then set -1 and print "Error:" with the message. Exercise 3, Clean the name: Write User with a name property whose setter strips and title-cases it, and a read-only initials property. Use "  ada lovelace ", print both, then set "grace hopper" and print initials. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:42–4:06

Great work. In this lecture you learned to turn a method into a read-only attribute with @property, validate assignments with a @name.setter method and compute values on demand from stored data. Next up: Magic Methods and Operator Overloading. See you there.
