# Lecture 53: Method Resolution Order and Super

**Section 6: Interview Q&A: Complex**  ·  Video length 5:06  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 53: Method Resolution Order and Super. Multiple inheritance questions catch a lot of candidates off guard. Once you understand the method resolution order, the diamond problem becomes easy to explain.

## Slide 2 · What you'll learn · 0:19–0:38

By the end of this lecture you'll be able to: explain what the method resolution order is, trace super calls through a diamond and print a class's MRO to check your answer.

## Slide 3 · The big idea · 0:38–1:29

Here's the interview question: what is the MRO, and how does super work with multiple inheritance? Here's the answer. The method resolution order is the order in which Python searches classes for a method. Python builds it with an algorithm called C3 linearization. It keeps each class before its parents, and it respects the order you list the parents in the class statement. The key points: the MRO is the search order. C3 keeps children before parents. super means the next class in the MRO, not simply the parent. And you can check the order with the mro attribute of any class.

## Slide 4 · Code walkthrough · 1:29–2:08

Let's look at the code. Class A has a hello method that returns A. B and C both inherit from A, and each one adds its own letter, then calls super dot hello. D inherits from both B and C, which makes a diamond shape. When we call hello on a D object, each super call moves to the next class in the MRO. Finally, we print the name of every class in D's MRO.

## Slide 5 · Run it: the output · 2:08–2:35

Now let's run it. Here's what Python prints. The first line is D, B, C, A. Notice that B's super call went to C, not straight to A, and A runs only once. The second line is the MRO itself: D, B, C, A, and then object at the end.

## Slide 6 · Tips and good habits · 2:35–3:05

A likely follow-up: draw the diamond problem. Put A at the top, B and C in the middle, and D at the bottom, then print D's MRO to show the order. And to say it in one line: super follows the method resolution order, so it calls the next class in line, not just the direct parent.

## Slide 7 · Remember this · 3:05–3:25

If you remember one thing from this lecture, make it this. The MRO is the order Python searches classes for a method. And super calls the next class in that order, not simply the parent.

## Slide 8 · Lab time · 3:25–4:44

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Print the MRO: Create classes Base, Left and Right, where Left and Right inherit from Base, and Child, which inherits from Left and Right. Predict the MRO, then print the class names from Child's MRO as a list. Exercise 2, Follow the super calls: Give classes P, Q, R and S a method called path. P returns its own name. The others return their own name, an arrow, and the result of super dot path. S inherits from Q and R. Predict, then print the path of an S object. Exercise 3, Each init runs once: Build a diamond: Top, then Mid one and Mid two, then Bottom. Each init method adds its name to a list called calls, then calls the init method of super. Create one Bottom object and print the list. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:44–5:06

Great work. In this lecture you learned to explain what the method resolution order is, trace super calls through a diamond and print a class's MRO to check your answer. Next up: What Is a Metaclass?. See you there.
