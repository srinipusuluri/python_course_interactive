# Lecture 5: Data Types

**Section 1: First Steps**  ·  Video length 3:35  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:16

Welcome to lecture 5: Data Types. Not every value is the same kind of thing. The number 16 and the text "16" behave very differently.

## Slide 2 · What you'll learn · 0:16–0:33

By the end of this lecture you'll be able to: name the five beginner types: int, float, str, bool, None, check any value's type with type() and understand dynamic typing.

## Slide 3 · The big idea · 0:33–1:04

A data type describes what kind of value an object represents. Common beginner types include int (whole numbers), float (decimal numbers), str (text), bool (True or False), and NoneType (no value). Here are the key points. int: whole numbers like 16. float: decimals like 19.99. str: text in quotes; bool: True or False. None: no value at all (NoneType).

## Slide 4 · Code walkthrough · 1:04–1:35

Let's look at the code. We create one variable for each of five types. age is an int, price is a float, name is a str, is_student is a bool and nothing is None. The built-in type function reports what kind of object a value is. We print the type of each variable in turn.

## Slide 5 · Run it: the output · 1:35–1:53

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Each line shows <class '...'> with the type name. None has its own type: NoneType.

## Slide 6 · Tips and good habits · 1:53–2:11

A quick tip: Use type(value) to inspect a value's type. And a good habit to build: Python has dynamic typing: a name can later refer to a value of a different type.

## Slide 7 · Remember this · 2:11–2:24

If you remember one thing from this lecture, make it this. The type determines what operations make sense for a value.

## Slide 8 · Lab time · 2:24–3:16

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Guess the type: Print the type of 42, 4.2, "42" and False, one per line. Guess each answer before you run. Exercise 2, Convert types: Convert the text "25" to an int and add 5. Convert the number 3 to a str and join it to "Level ". Print both results. Exercise 3, Dynamic typing: Set value = 10 and print its type. Then set value = "ten" and print its type again. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:16–3:35

Great work. In this lecture you learned to name the five beginner types: int, float, str, bool, None, check any value's type with type() and understand dynamic typing. Next up: Operators. See you there.
