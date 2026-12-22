# Lecture 63: Multiple Inheritance and the MRO

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 3:55  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 63: Multiple Inheritance and the MRO. Sometimes a class needs skills from two parents. Python allows that, and the method resolution order decides which parent's method wins.

## Slide 2 · What you'll learn · 0:19–0:40

By the end of this lecture you'll be able to: create a class that inherits from two parent classes, read the method resolution order with __mro__ and add small reusable features with mixin classes.

## Slide 3 · The big idea · 0:40–1:09

A class can inherit from several parents. Python decides which method to use with the Method Resolution Order (MRO), shown in ClassName.__mro__. Here are the key points. class C(A, B): lists two parents. Parents are searched left to right. C.__mro__ shows the search order. super() follows the MRO, not just the parent.

## Slide 4 · Code walkthrough · 1:09–1:50

Let's look at the code. Walker and Swimmer both define a method called move, and Swimmer also has dive. Duck inherits from both, with Walker listed first, and adds nothing new. When we call move on a duck, Python searches Duck, then Walker, so walks wins. dive is not in Walker, so Python keeps going and finds it in Swimmer. The last line prints the class names from Duck's double underscore mro attribute, which is that search order.

## Slide 5 · Run it: the output · 1:50–2:11

Now let's run it. Here's what Python prints. Take a look at the output, and notice: move() returned walks because Walker is listed first. The MRO ends with object, the root of every class.

## Slide 6 · Tips and good habits · 2:11–2:30

A quick tip: Mixins (small single-purpose parent classes) are the safest way to use it. And a good habit to build: Python searches parents in MRO order, left to right.

## Slide 7 · Remember this · 2:30–2:43

If you remember one thing from this lecture, make it this. A class can inherit from several parents.

## Slide 8 · Lab time · 2:43–3:31

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Swap the order: Create Penguin(Swimmer, Walker) with no new code. Print its move() result and the names of the classes in Penguin.__mro__. Exercise 2, A JSON mixin: Create Product(JsonMixin, Item) with no new code. Make Product("pen", 2) and print its to_json() result. Exercise 3, Diamond with super(): Write Left(Base) and Right(Base) whose hello() returns [their name] + super().hello(), and Child(Left, Right) doing the same. Print Child().hello(). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:31–3:55

Great work. In this lecture you learned to create a class that inherits from two parent classes, read the method resolution order with __mro__ and add small reusable features with mixin classes. Next up: Polymorphism and Duck Typing. See you there.
