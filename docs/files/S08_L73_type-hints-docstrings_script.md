# Lecture 73: Type Hints and Docstrings

**Section 8: Python Best Practices**  ·  Video length 5:16  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:24

Welcome to lecture 73: Type Hints and Docstrings. A function signature should tell you what goes in and what comes out without reading the body. Type hints and docstrings do exactly that, and they let tools catch bugs before you run the code.

## Slide 2 · What you'll learn · 0:24–0:46

By the end of this lecture you'll be able to: add type hints to parameters and return values, write a one-line docstring that starts with a verb and use a union with None for values that may be missing.

## Slide 3 · The big idea · 0:46–1:31

Here's the idea. Every public function should have type hints and a short docstring. The hints tell readers and tools, like mypy and your editor, what types go in and what comes out. The docstring says what the function is for. Python does not enforce hints when the code runs, but checkers use them to catch many bugs early. The key points: hints describe inputs and outputs. A docstring explains the purpose. Python ignores hints at run time. And tools use them to find bugs before you run anything.

## Slide 4 · Code walkthrough · 1:31–2:10

Let's look at the code. The average function says numbers is a list of floats and it returns a float. Its docstring explains the job and warns that an empty list raises a ValueError. Next, find user takes an integer id and a dictionary from ints to strings, and returns a string or None. It uses get, so an unknown id gives None. Finally we call both functions and print the first line of the docstring.

## Slide 5 · Run it: the output · 2:10–2:34

Now let's run it. Here's what Python prints. The average is eighteen point oh. Id two finds Ben, while id nine is unknown, so we get None. The last line is the docstring itself, which Python keeps on the function for help and tools.

## Slide 6 · Tips and good habits · 2:34–3:04

A tool tip: write the first line of a docstring as a short sentence that starts with a verb, like return the average of a list. Put details such as errors on later lines. In practice, install mypy and run it on your file. It reads your hints and reports type mistakes before the code ever runs.

## Slide 7 · Remember this · 3:04–3:26

If you remember one thing from this lecture, make it this. Type hints and docstrings document what a function takes, what it returns and what it does. And they let tools like mypy find bugs before your code runs.

## Slide 8 · Lab time · 3:26–4:50

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Add hints and a docstring: Add type hints and a docstring to the greet function: name is a string, times is an integer with a default of one, and it returns a string. Print a greeting for Ana twice, then print each annotated name with the name of its type. Exercise 2, Hints are not enforced: Write a function called double, hinted to take and return an integer, that returns x times two. Predict the results, then print double of four and double of the text a b. Python runs both, because hints are not checked at run time. Exercise 3, Maybe a value: Write a function called find price that takes an item name and a dictionary of prices, and returns a float or None. Give it a docstring. Print the price of tea, the price of cake, which is missing, and the docstring. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:50–5:16

Great work. In this lecture you learned to add type hints to parameters and return values, write a one-line docstring that starts with a verb and use a union with None for values that may be missing. Next up: Use with for Files and Resources. See you there.
