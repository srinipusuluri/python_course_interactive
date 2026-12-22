# Lecture 4: Variables

**Section 1: First Steps**  ·  Video length 3:44  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:14

Welcome to lecture 4: Variables. Programs need to remember things: a name, a score, a price. Variables are how Python remembers.

## Slide 2 · What you'll learn · 0:14–0:30

By the end of this lecture you'll be able to: create variables with =, follow Python naming rules and snake_case and reuse and update a stored value.

## Slide 3 · The big idea · 0:30–1:05

A variable is a named reference to a value. The assignment operator = binds a name to an object. Python figures out the type at runtime, so you do not declare it in advance. Here are the key points. name = value creates a variable. No type declaration needed; Python works it out. Use snake_case; start with a letter or underscore. Names are case-sensitive: Age and age differ.

## Slide 4 · Code walkthrough · 1:05–1:36

Let's look at the code. Here we create three variables with the equals sign. student_name holds text, age holds a whole number and score holds a decimal. We never told Python the types. It works them out from the values. Then we print each variable by name, and Python shows the value stored under it.

## Slide 5 · Run it: the output · 1:36–1:55

Now let's run it. Here's what Python prints. Take a look at the output, and notice: print(student_name) shows Maya, not the word student_name. Each value keeps its own type: text, whole number, decimal.

## Slide 6 · Tips and good habits · 1:55–2:17

A quick tip: Names are case-sensitive. Use descriptive names such as student_name rather than x when the meaning matters. And a good habit to build: Choose readable names. A single = assigns a value; it does not mean equality testing.

## Slide 7 · Remember this · 2:17–2:32

If you remember one thing from this lecture, make it this. A variable stores a value under a name so you can reuse it.

## Slide 8 · Lab time · 2:32–3:26

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Store a profile: Create variables city, year and temperature with values "Dallas", 2026 and 21.5. Print each on its own line. Exercise 2, Update a value: Start with points = 10. Add 5 to it using points = points + 5, then print points. Exercise 3, Swap two values: Given a = 1 and b = 2, swap them so a is 2 and b is 1. Print a and b. Hint: a, b = b, a Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:26–3:44

Great work. In this lecture you learned to create variables with =, follow Python naming rules and snake_case and reuse and update a stored value. Next up: Data Types. See you there.
