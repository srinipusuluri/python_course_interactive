# Lecture 56: Flexible Arguments with *args

**Section 12C: Advanced Programming Concepts**  ·  Video length 4:02  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 56: Flexible Arguments with *args. Some functions should accept two values, five values, or none at all. With star args, one function handles any number of inputs.

## Slide 2 · What you'll learn · 0:19–0:38

By the end of this lecture you'll be able to: collect extra positional arguments with *args, combine fixed parameters with *args and unpack a list into arguments with a star.

## Slide 3 · The big idea · 0:38–1:07

*args collects any number of extra positional arguments into a tuple, so a function can accept a flexible number of inputs. Here are the key points. *args gathers extras into a tuple. args is just a name; the star matters. Fixed parameters come before *args. f(*values) unpacks a list into arguments.

## Slide 4 · Code walkthrough · 1:07–1:45

Let's look at the code. total uses star numbers, so every value you pass lands in one tuple. It prints that tuple and returns the sum. Calling it with one, two, three gives six, and calling it with nothing gives an empty tuple and zero. log takes a fixed level first, then any number of messages, and joins them with spaces. Finally, star values unpacks the list into three separate arguments.

## Slide 5 · Run it: the output · 1:45–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: total() with no arguments received an empty tuple (). total(*values) received (4, 5, 6) and returned 15.

## Slide 6 · Tips and good habits · 2:05–2:25

A quick tip: The name args is just a convention; the star is what matters. And a good habit to build: Inside the function, args is a tuple of the extra positional values.

## Slide 7 · Remember this · 2:25–2:45

If you remember one thing from this lecture, make it this. *args collects any number of extra positional arguments into a tuple, so a function can accept a flexible number of inputs.

## Slide 8 · Lab time · 2:45–3:40

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Biggest value: Write largest(*nums) that returns the biggest number, or None when no numbers are given. Print largest(3, 9, 4) and largest(). Exercise 2, Join with a separator: Write join_with(sep, *parts) that turns every part into a string and joins them with sep. Print join_with("-", 2026, 12, 15) and join_with(" / ", "a", "b"). Exercise 3, Unpack into average: Write average(*nums) that returns the mean. With scores = [88, 92, 79], print average(*scores) and average(*scores, 81), both with one decimal. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:40–4:02

Great work. In this lecture you learned to collect extra positional arguments with *args, combine fixed parameters with *args and unpack a list into arguments with a star. Next up: Keyword Arguments with **kwargs. See you there.
