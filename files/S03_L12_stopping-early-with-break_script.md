# Lecture 12: Stopping Early with break

**Section 3: Loops & Control**  ·  Video length 3:18  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 12: Stopping Early with break. What if you find what you're looking for halfway through a loop? break lets you stop right there.

## Slide 2 · What you'll learn · 0:17–0:34

By the end of this lecture you'll be able to: exit a loop early with break, combine break with an if test and tell break apart from continue.

## Slide 3 · The big idea · 0:34–1:00

break immediately exits the nearest enclosing loop. Use it when a stop condition is reached before the loop naturally finishes. Here are the key points. break leaves the nearest loop at once. Usually sits inside an if. Code after the loop still runs. Works in for and while loops.

## Slide 4 · Code walkthrough · 1:00–1:24

Let's look at the code. The loop goes through 1 to 5. When number equals 4, break runs and the loop ends immediately, so 4 is never printed. Python then carries on after the loop and prints Loop finished.

## Slide 5 · Run it: the output · 1:24–1:41

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 1, 2 and 3 print, then the loop stops. Loop finished still prints.

## Slide 6 · Tips and good habits · 1:41–1:57

A quick tip: break exits the loop; it does not merely skip one iteration. And a good habit to build: Use break for a clear early-exit condition.

## Slide 7 · Remember this · 1:57–2:08

If you remember one thing from this lecture, make it this. break stops the current loop early.

## Slide 8 · Lab time · 2:08–2:59

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, First negative: Loop over [3, 7, -2, 5, -8] and print the first negative number, then stop. Exercise 2, Password tries: Loop over the guesses ["abc", "1234", "python", "x"]. Print Wrong for each wrong guess and stop with Welcome! when you reach "python". Exercise 3, Stop at the limit: Use while True to add 7 to total each time. Break when total is more than 30, then print total. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 2:59–3:18

Great work. In this lecture you learned to exit a loop early with break, combine break with an if test and tell break apart from continue. Next up: Skipping with continue. See you there.
