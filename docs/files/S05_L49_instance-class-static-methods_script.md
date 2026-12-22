# Lecture 49: Instance, Class and Static Methods

**Section 5: Interview Q&A: Intermediate**  ·  Video length 5:04  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 49: Instance, Class and Static Methods. Choosing the right kind of method makes your classes cleaner, and this comparison is a favorite question in Python interviews.

## Slide 2 · What you'll learn · 0:17–0:38

By the end of this lecture you'll be able to: tell instance, class and static methods apart, use a class method as an alternative constructor and use a static method for a helper with no self.

## Slide 3 · The big idea · 0:38–1:22

Here's the interview question: What is the difference between an instance method, a class method and a static method? The answer: an instance method receives self and works with one object. A class method receives cls and works with the class, often as an alternative constructor. A static method receives neither. It's just a function placed inside the class for organization. The key points: instance methods get self. Class methods get cls and make good factories. Static methods get neither. Think object behavior, factory and utility.

## Slide 4 · Code walkthrough · 1:22–2:02

Let's look at the code. Pizza has a class variable called count. The init method stores the size and adds one to the count. Describe is an instance method that uses self. Small is a class method that returns cls of eight, a ready made small pizza. Is valid size is a static method that checks the size is between six and eighteen. We make a small pizza, then print its description, whether twenty is valid, and the count.

## Slide 5 · Run it: the output · 2:02–2:23

Now let's run it. Here's what Python prints. Eight inch pizza, from the instance method. False, because twenty is outside the valid range. And one, because the class method created exactly one pizza through the init method.

## Slide 6 · Tips and good habits · 2:23–2:55

A likely follow-up is a real use for each. An instance method for object behavior, a class method as a factory, and a static method for a utility. Class methods also work well with subclasses, because cls is the subclass. And to say it in one line: self means the object, cls means the class, and a static method gets neither.

## Slide 7 · Remember this · 2:55–3:15

If you remember one thing from this lecture, make it this. Instance methods get self. Class methods get cls and make great factories. And static methods get neither. They are helpers kept inside the class.

## Slide 8 · Lab time · 3:15–4:40

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Call each kind: Write a class called Temp that stores a Celsius value c. Add an instance method f that converts it to Fahrenheit, and a static method is cold that returns whether a temperature is below five. Print f for twenty degrees, and is cold for two. Exercise 2, A factory class method: Make a subclass of Temp called Temp2, with a class method from f that converts Fahrenheit to Celsius and returns a new object built with cls. Make t from two hundred twelve Fahrenheit, then print its c value and its type name, to show that cls is the subclass. Exercise 3, Count with the class: Write a class called Counter with a class variable made that starts at zero. The init method adds one to it. Add a class method how many that returns the class variable. Create three objects, then print how many. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:40–5:04

Great work. In this lecture you learned to tell instance, class and static methods apart, use a class method as an alternative constructor and use a static method for a helper with no self. Next up: Scope and the LEGB Rule. See you there.
