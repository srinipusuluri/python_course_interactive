# Lecture 46: Mutable Default Arguments

**Section 5: Interview Q&A: Intermediate**  ·  Video length 4:47  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 46: Mutable Default Arguments. This is one of the most famous Python gotchas. It causes real bugs in production, and interviewers ask about it all the time.

## Slide 2 · What you'll learn · 0:18–0:37

By the end of this lecture you'll be able to: explain when default values are created, spot the shared mutable default bug and fix it with None and a new list inside.

## Slide 3 · The big idea · 0:37–1:23

Here's the interview question: What is wrong with a function whose default argument is an empty list? The answer: default values are created once, when the function is defined, not on every call. So a mutable default, like a list, is shared between calls and keeps growing. Use None as the default, and create a new list inside the function. The key points: defaults are created once. A list default is shared by every call. Use None and build the list inside. And the same trap applies to dictionaries and sets.

## Slide 4 · Code walkthrough · 1:23–2:01

Let's look at the code. The bad function has a bucket that defaults to an empty list. It appends the item and returns the bucket. We call it with one and with two, and print both results. The good function defaults bucket to None. If bucket is None, it makes a fresh empty list. Then it appends the item and returns the bucket. We call it the same way and print both results.

## Slide 5 · Run it: the output · 2:01–2:23

Now let's run it. Here's what Python prints. The bad version prints one, two twice, because both calls returned the very same list. The good version prints one, and then two, because each call made its own new list.

## Slide 6 · Tips and good habits · 2:23–2:53

A likely follow-up: this is a very popular gotcha question, so you may be asked to prove that the list is shared, or why None is the safe default. The same bug happens with dictionaries and sets. And to say it in one line: use None as the default, then create the list inside the function.

## Slide 7 · Remember this · 2:53–3:14

If you remember one thing from this lecture, make it this. Default values are created once, when the function is defined. So never use a mutable default. Use None, and create the list inside the function.

## Slide 8 · Lab time · 3:14–4:25

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Watch it grow: Write a function called remember with a list default called seen. It appends x and returns the length of seen. Call it with a, b and c and print the three results on one line. Predict first: one one one, or one two three? Exercise 2, Look at the defaults: After the calls above, print the defaults attribute of the remember function, to see the shared list that is stored on the function object itself. Exercise 3, Fix it with None: Write safe remember, with seen defaulting to None. When seen is None, create a new list. Then append x and return the length. Print the results for a, b and c on one line. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:25–4:47

Great work. In this lecture you learned to explain when default values are created, spot the shared mutable default bug and fix it with None and a new list inside. Next up: Args and Kwargs. See you there.
