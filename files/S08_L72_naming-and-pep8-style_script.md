# Lecture 72: Naming and PEP 8 Style

**Section 8: Python Best Practices**  ·  Video length 4:55  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 72: Naming and PEP 8 Style. Code is read far more often than it is written. Good names and a consistent style make your Python easy to read for teammates, reviewers and your future self.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: name variables and functions in snake case, name classes in PascalCase and constants in caps and spot cryptic names and replace them with clear ones.

## Slide 3 · The big idea · 0:42–1:26

Here's the idea. PEP 8 is Python's official style guide, and following it makes every Python file feel familiar. Avoid short, cryptic names like d, x1 or list two, because readable code is read many more times than it is written. The key points: use snake case, all lowercase with underscores, for variables, functions and attributes. Use Pascal case, where each word starts with a capital, for classes. Use all capitals for constants. Indent with four spaces. And pick names that say what the value means.

## Slide 4 · Code walkthrough · 1:26–2:04

Let's look at the code. Max login attempts is a constant, so it is written in capital letters. Shopping cart is a class, so each word starts with a capital. Its attribute items is snake case, and so are the methods add item and total price. The parameters unit price and quantity say exactly what they hold. At the bottom we add a notebook and pens, then print the total and the constant.

## Slide 5 · Run it: the output · 2:04–2:28

Now let's run it. Here's what Python prints. The total is twenty six point five: four notebooks at three fifty, plus ten pens at one twenty five. Then the constant prints three. The clear names make it easy to check that math by eye.

## Slide 6 · Tips and good habits · 2:28–2:56

A tool tip: let a tool handle formatting. Ruff or Black fix spacing and layout for you, so reviews can focus on logic. In practice, install ruff with pip, then run ruff check to find problems and ruff format to fix the layout. Hook it into your editor so every file stays consistent.

## Slide 7 · Remember this · 2:56–3:17

If you remember one thing from this lecture, make it this. Use snake case for functions and variables, Pascal case for classes, and all capitals for constants. And always choose names that say what the value means.

## Slide 8 · Lab time · 3:17–4:32

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Rename a function: The starter has a function with a Pascal case name and one letter parameters. Rewrite it as calc area, with parameters width and height, and print the area for three by four, and for two and a half by two. Exercise 2, Check snake case names: Write a function called is snake case that returns True when a name uses only lowercase letters, digits and underscores, and starts with a letter. Test it on three names. Exercise 3, Constant plus class: Create a constant called tax rate set to eight percent, and a class called Invoice that stores an amount and has a method called total with tax. Round to two places, and print the totals for one hundred and for twenty five. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:32–4:55

Great work. In this lecture you learned to name variables and functions in snake case, name classes in PascalCase and constants in caps and spot cryptic names and replace them with clear ones. Next up: Type Hints and Docstrings. See you there.
