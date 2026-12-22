# Lecture 11: The while Loop

**Section 3: Loops & Control**  ·  Video length 3:26  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 11: The while Loop. Sometimes you don't know how many times to repeat. You only know when to stop. That's a while loop.

## Slide 2 · What you'll learn · 0:17–0:34

By the end of this lecture you'll be able to: repeat while a condition is True, update the state so the loop ends and spot and avoid infinite loops.

## Slide 3 · The big idea · 0:34–1:04

A while loop repeats as long as its condition remains True. Update the state inside the loop so that it eventually stops. Here are the key points. while condition: repeats as long as it's True. Change something inside the loop each time. The loop ends when the condition becomes False. Forget the update and the loop never ends.

## Slide 4 · Code walkthrough · 1:04–1:31

Let's look at the code. count starts at 1. The loop checks count is at most 3. It's True, so the body runs. Inside, we print the count, then add 1 to it with plus-equals. When count reaches 4 the test is False and the loop stops.

## Slide 5 · Run it: the output · 1:31–1:48

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The body ran three times. count += 1 is what lets the loop finish.

## Slide 6 · Tips and good habits · 1:48–2:05

A quick tip: A condition that never becomes false can create an infinite loop. And a good habit to build: Check that every while loop has a sensible stopping condition.

## Slide 7 · Remember this · 2:05–2:15

If you remember one thing from this lecture, make it this. while is condition-driven repetition.

## Slide 8 · Lab time · 2:15–3:06

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Countdown: Use a while loop to count down from 5 to 1, then print Liftoff! Exercise 2, Doubling savings: Start with savings = 1. Double it in a while loop until it is more than 100. Print the final value. Exercise 3, Count the steps: Start with n = 50. Keep dividing by 2 with // until n is 0, counting how many steps it takes. Print the count. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:06–3:26

Great work. In this lecture you learned to repeat while a condition is True, update the state so the loop ends and spot and avoid infinite loops. Next up: Stopping Early with break. See you there.
