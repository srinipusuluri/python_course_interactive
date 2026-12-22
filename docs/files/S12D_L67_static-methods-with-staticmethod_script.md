# Lecture 67: Static Methods with @staticmethod

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 4:00  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 67: Static Methods with @staticmethod. Some helper functions belong with a class but never touch its data. A static method keeps them organised inside the class, with no self needed.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: define helper methods with @staticmethod, call static methods on the class or on an object and use static helpers inside other methods of a class.

## Slide 3 · The big idea · 0:41–1:10

A static method belongs to the class's namespace but receives neither self nor cls. Use it for helper logic that does not need the object. Here are the key points. No self and no cls parameter. Call it as ClassName.method(). Good for checks and conversions. Groups related helpers in one class.

## Slide 4 · Code walkthrough · 1:10–1:49

Let's look at the code. Validator groups two helper functions. Both are marked with the staticmethod decorator, so neither one takes self or cls. is adult only looks at the age it receives and checks if it is 18 or more. is valid email checks for an at sign, and for a dot in the part after it. We call both straight on the class, without creating an object, and print the results.

## Slide 5 · Run it: the output · 1:49–2:07

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Validator.is_adult(20) printed True. "not-an-email" has no @ sign, so it printed False.

## Slide 6 · Tips and good habits · 2:07–2:26

A quick tip: If a method never uses self, it is a good candidate for @staticmethod. And a good habit to build: Call it as ClassName.method(...) or on an instance.

## Slide 7 · Remember this · 2:26–2:43

If you remember one thing from this lecture, make it this. A static method belongs to the class's namespace but receives neither self nor cls.

## Slide 8 · Lab time · 2:43–3:36

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Temperature helper: Write class Convert with a static method c_to_f(c) that returns c * 9 / 5 + 32. Print Convert.c_to_f(100) and Convert.c_to_f(0). Exercise 2, Class or object: Write MathTools with a static method is_even(n). Print MathTools.is_even(4), then call it on an object: MathTools().is_even(7). Exercise 3, Helper inside a class: Write Order(prices) with a static add_tax(price, rate=0.1) returning round(price * (1 + rate), 2), and total() using it on the sum. Print Order([10, 20]).total() and Order.add_tax(50). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:36–4:00

Great work. In this lecture you learned to define helper methods with @staticmethod, call static methods on the class or on an object and use static helpers inside other methods of a class. Next up: Alternative Constructors: @classmethod. See you there.
