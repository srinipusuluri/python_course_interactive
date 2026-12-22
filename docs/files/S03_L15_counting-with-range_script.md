# Lecture 15: Counting with range()

**Section 3: Loops & Control**  ·  Video length 3:45  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:16

Welcome to lecture 15: Counting with range(). range() is the engine behind most counting loops. Once you know its three forms, loops get easy.

## Slide 2 · What you'll learn · 0:16–0:33

By the end of this lecture you'll be able to: use range(stop), range(start, stop) and range(start, stop, step), remember that stop is excluded and count down with a negative step.

## Slide 3 · The big idea · 0:33–1:12

range() creates an iterable sequence of integers, commonly used with for. range(stop), range(start, stop), and range(start, stop, step) control the sequence. The stop value is excluded. In a for loop, range() sets how many times the loop runs and which number it gets each time. Here are the key points. range(5) gives 0, 1, 2, 3, 4. range(2, 6) gives 2, 3, 4, 5. range(10, 0, -2) counts down by 2. start is included, stop is not.

## Slide 4 · Code walkthrough · 1:12–1:49

Let's look at the code. We wrap range in list so we can see every number it makes. range of 5 starts at 0 and stops before 5. range 2 to 6 stops before 6. A step of minus 2 counts down. In the loops, range decides how many times the body runs and which number i gets each time. The last loop counts in steps of 3.

## Slide 5 · Run it: the output · 1:49–2:07

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 15 is never printed by range(15). i * i gives each square from 1 to 25.

## Slide 6 · Tips and good habits · 2:07–2:27

A quick tip: range(15) gives 0 to 14, so the loop runs 15 times. range(1, 5) produces 1, 2, 3, 4—not 5. And a good habit to build: Remember: start is included, stop is excluded.

## Slide 7 · Remember this · 2:27–2:40

If you remember one thing from this lecture, make it this. range() is a convenient way to generate integer sequences.

## Slide 8 · Lab time · 2:40–3:25

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Times table: Print the 7 times table from 7 x 1 to 7 x 10, like 7 x 1 = 7. Exercise 2, Even numbers: Print the even numbers from 2 to 20 on one line, using a step. Exercise 3, Countdown list: Make a list of 10 down to 1 with list(range(...)) and print it. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:25–3:45

Great work. In this lecture you learned to use range(stop), range(start, stop) and range(start, stop, step), remember that stop is excluded and count down with a negative step. Next up: Defining Functions. See you there.
