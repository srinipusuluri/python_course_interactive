# Lecture 33: Project: Countdown Timer

**Section 11: Beginner Projects**  ·  Video length 3:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 33: Project: Countdown Timer. Timers are everywhere, from ovens to rocket launches. This small project counts down second by second and shows how a program can pause.

## Slide 2 · What you'll learn · 0:19–0:40

By the end of this lecture you'll be able to: pause a program with time.sleep(), count down with a while loop and seconds -= 1 and reject negative start values before the loop runs.

## Slide 3 · The big idea · 0:40–1:08

Build a simple countdown that starts from a number of seconds and counts down to zero. The time module pauses briefly between updates. Here are the key points. import time gives you sleep(). time.sleep(1) waits one second. seconds -= 1 moves toward zero. The loop stops when seconds hits 0.

## Slide 4 · Code walkthrough · 1:08–1:44

Let's look at the code. We import time so the program can pause. We ask where the countdown starts and turn the answer into a number. A negative number gets a warning. Otherwise the while loop runs as long as seconds is above zero. Each pass prints the seconds left, sleeps for one second and takes one away. When the loop ends we print time is up.

## Slide 5 · Run it: the output · 1:44–2:06

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The numbers count down from 3 to 1, not to 0. Time is up! prints once, after the loop ends.

## Slide 6 · Tips and good habits · 2:06–2:27

A quick tip: Start with 5 seconds. You can change time.sleep(1) to time.sleep(0.5) for a faster demonstration. And a good habit to build: time.sleep(1) pauses for one second. The loop ends when seconds reaches zero.

## Slide 7 · Remember this · 2:27–2:42

If you remember one thing from this lecture, make it this. This project practices imports, while loops, numeric updates, and time.sleep().

## Slide 8 · Lab time · 2:42–3:31

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Plain countdown: Use a while loop to print the numbers from seconds down to 1, then print Liftoff! Exercise 2, Quick timer: Count down from seconds, printing like 4..., and pause with time.sleep(0.04) on each pass. Finish with Time is up! Exercise 3, Minutes and seconds: Count down from 125 seconds in steps of 30 and print each value as mm:ss using divmod(), then print Time is up! Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:31–3:54

Great work. In this lecture you learned to pause a program with time.sleep(), count down with a while loop and seconds -= 1 and reject negative start values before the loop runs. Next up: Project: Unit Converter. See you there.
