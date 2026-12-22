# Lecture 79: Type Hinting in Python

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:14  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 79: Type Hinting in Python. Type hints tell readers and tools what kind of data a function expects. They help you catch mistakes early, before your users ever see them.

## Slide 2 · What you'll learn · 0:20–0:43

By the end of this lecture you'll be able to: add type hints to function parameters and return values, use modern hints like list[int] and int | None and explain that Python does not enforce hints at run time.

## Slide 3 · The big idea · 0:43–1:18

Type hints document what types a function expects and returns. Python does not enforce them at run time, but editors and tools such as mypy use them to catch bugs early. Here are the key points. def f(x: int) -> str: adds hints. list[int] and dict[str, float] for containers. int | None means a value or nothing. Hints are not checked at run time.

## Slide 4 · Code walkthrough · 1:18–1:58

Let's look at the code. average takes a list of ints and returns a float, and the hints say exactly that. find user returns an int or None, because the name might be missing. We print an average, then a lookup for bob, who is not there, so we get None. The annotations attribute shows the stored hints. Finally, total is hinted as an int, yet we assign a string, and Python runs it anyway.

## Slide 5 · Run it: the output · 1:58–2:18

Now let's run it. Here's what Python prints. Take a look at the output, and notice: find_user returned None for the missing bob. total printed five even though it was hinted int.

## Slide 6 · Tips and good habits · 2:18–2:37

A quick tip: Use list[int], dict[str, float] and int | None in modern Python. And a good habit to build: Hints describe intent; they do not change how the code runs.

## Slide 7 · Remember this · 2:37–2:52

If you remember one thing from this lecture, make it this. Type hints document what types a function expects and returns.

## Slide 8 · Lab time · 2:52–3:48

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Hint a function: Write full_name(first: str, last: str) -> str that joins the names with a space. Print full_name("Ada", "Lovelace") and full_name.__annotations__["return"]. Exercise 2, Optional result: Write price_of(item: str) -> float | None that returns the price from prices, or None if it is missing. Print the results for "pen" and "lamp". Exercise 3, Inspect the hints: Write total(items: list[int], bonus: int = 0) -> int returning the sum plus bonus. Print total([1, 2, 3], bonus=4), then each name and hint from get_type_hints(total). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:48–4:14

Great work. In this lecture you learned to add type hints to function parameters and return values, use modern hints like list[int] and int | None and explain that Python does not enforce hints at run time. Next up: Functional Programming Basics. See you there.
