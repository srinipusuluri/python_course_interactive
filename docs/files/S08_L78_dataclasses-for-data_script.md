# Lecture 78: Use Dataclasses for Data Containers

**Section 8: Python Best Practices**  ·  Video length 5:25  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 78: Use Dataclasses for Data Containers. Many classes do little more than hold data, yet we write the same init and repr code again and again. Dataclasses write that code for you, with fewer chances for mistakes.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: create a data class with the dataclass decorator, make read-only values with frozen equals True and give list fields a safe default with default factory.

## Slide 3 · The big idea · 0:42–1:26

Here's the idea. When a class mostly stores data, use the dataclass decorator. Python then writes the init method, a readable repr and equality checks for you, so there is less code to maintain and fewer mistakes. Use frozen equals True for values that should never change, and a default factory for list defaults. The key points: dataclass writes the boring methods for you. Frozen makes objects read only. A default factory gives each object its own fresh list. And every field needs a type hint.

## Slide 4 · Code walkthrough (1/2) · 1:26–2:06

Let's look at the code. We import dataclass and field. Point is a frozen dataclass with two fields, x and y, so its values cannot change. Student is a normal dataclass with a name, a grade that defaults to one, and a list of courses. The courses default uses field with a default factory of list, so every student gets a fresh list. Then we create a point, print it, and compare it with an equal point.

## Slide 5 · Code walkthrough (2/2) · 2:06–2:32

Next, we create a student called Asha, add Python to her courses, and print the student. Then we try to change x on the frozen point. That raises an error, so we catch it and print the name of the error type, which is frozen instance error.

## Slide 6 · Run it: the output · 2:32–2:59

Now let's run it. Here's what Python prints. The point shows a clean repr with its field names, which we did not write ourselves. Two points with the same values are equal. The student prints with the default grade and its course list. And changing the frozen point is blocked.

## Slide 7 · Tips and good habits · 2:59–3:29

A tool tip: add a type hint to every field. Dataclasses use the hints to find the fields, so an attribute without a hint is not a field at all. In practice, for validating outside data, like JSON from an API, look at pydantic. For plain data holders in your own code, standard dataclasses are enough.

## Slide 8 · Remember this · 3:29–3:48

If you remember one thing from this lecture, make it this. The dataclass decorator removes boilerplate code. Use frozen equals True for read only data, and a default factory for list defaults.

## Slide 9 · Lab time · 3:48–5:02

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Your first dataclass: Turn the Book class into a dataclass with a title string and a pages integer. Print a book called Dune with four hundred twelve pages, then print whether it equals another book with the same values. Exercise 2, A safe list default: Write a Playlist dataclass with a name and a list of songs that uses a default factory. Make two playlists, Gym and Chill, add the song Run to Gym only, and print both. Exercise 3, Freeze a value: Write a frozen Money dataclass with an amount and a currency, and an add method that returns a new Money object. Print ten dollars plus five and a half dollars. Then try to change the amount, and print the error type. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:02–5:25

Great work. In this lecture you learned to create a data class with the dataclass decorator, make read-only values with frozen equals True and give list fields a safe default with default factory. Next up: Pathlib and F-Strings. See you there.
