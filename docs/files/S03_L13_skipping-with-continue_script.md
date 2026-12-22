# Lecture 13: Skipping with continue

**Section 3: Loops & Control**  ·  Video length 3:05  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:14

Welcome to lecture 13: Skipping with continue. Sometimes you want to skip one item but keep the loop going. That's continue.

## Slide 2 · What you'll learn · 0:14–0:31

By the end of this lecture you'll be able to: skip one pass of a loop with continue, filter items inside a loop and compare continue with break.

## Slide 3 · The big idea · 0:31–0:58

continue skips the remaining statements in the current iteration and moves to the next iteration of the loop. Here are the key points. continue jumps to the next pass. The rest of the body is skipped for that item. The loop itself keeps running. break ends the loop; continue does not.

## Slide 4 · Code walkthrough · 0:58–1:19

Let's look at the code. The loop goes through 1 to 5. When number is 3, continue jumps straight to the next number, so print is skipped. Every other number prints as normal.

## Slide 5 · Run it: the output · 1:19–1:33

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 3 is missing; everything else prints.

## Slide 6 · Tips and good habits · 1:33–1:50

A quick tip: Unlike break, continue does not end the loop. And a good habit to build: Use continue when one item should be skipped but processing should carry on.

## Slide 7 · Remember this · 1:50–2:01

If you remember one thing from this lecture, make it this. continue skips one iteration's remaining work.

## Slide 8 · Lab time · 2:01–2:46

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Skip the vowels: Loop over "programming" and print only the consonants, all on one line. Exercise 2, Odd numbers only: Loop over range(1, 11) and print only the odd numbers, using continue to skip even ones. Exercise 3, Ignore bad scores: Add up [80, -1, 95, -1, 70], skipping any -1 values with continue. Print the total. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 2:46–3:05

Great work. In this lecture you learned to skip one pass of a loop with continue, filter items inside a loop and compare continue with break. Next up: The pass Placeholder. See you there.
