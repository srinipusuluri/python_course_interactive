# Lecture 29: Project: Number Guessing Game

**Section 11: Beginner Projects**  ·  Video length 4:13  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 29: Project: Number Guessing Game. Games are a fun way to practise loops and conditions. Here the computer picks a secret number and gives hints until you guess it.

## Slide 2 · What you'll learn · 0:20–0:42

By the end of this lecture you'll be able to: pick a secret number with random.randint(), repeat guesses with while True and stop with break and give higher or lower hints with if, elif and else.

## Slide 3 · The big idea · 0:42–1:12

The computer chooses a secret number. The player repeatedly guesses until the answer is correct. The program gives higher/lower hints and counts attempts. Here are the key points. randint(1, 20) includes both ends. while True repeats until break runs. attempts += 1 counts each guess. if / elif / else picks the right hint.

## Slide 4 · Code walkthrough · 1:12–1:53

Let's look at the code. We import random and pick a secret number from one to twenty. attempts starts at zero. Inside a while true loop we read a guess, turn it into a number and add one to attempts. If the guess is lower than the secret we say too low, if it is higher we say too high. Otherwise it is correct, so we print the number of attempts and break out of the loop.

## Slide 5 · Run it: the output · 1:53–2:14

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Each wrong guess prints a hint and asks again. The game ends with the total number of attempts.

## Slide 6 · Tips and good habits · 2:14–2:36

A quick tip: Change the range from 1–20 to 1–100 and see how the game feels. And a good habit to build: while True repeats until break runs. if / elif / else chooses the right hint.

## Slide 7 · Remember this · 2:36–2:52

If you remember one thing from this lecture, make it this. This project practices random numbers, while loops, conditions, input conversion, and break.

## Slide 8 · Lab time · 2:52–3:49

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Give one hint: With secret = 14 and guess = 9, print Too low., Too high. or Correct! using if, elif and else. Exercise 2, Replay the guesses: Loop over the guesses list for secret = 15. Print a hint for each guess, count attempts, and when correct print the attempt count and break. Exercise 3, Computer plays itself: After random.seed(7), pick secret = random.randint(1, 20). Let the computer guess the middle of low and high each time, print every guess, then the attempts. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:49–4:13

Great work. In this lecture you learned to pick a secret number with random.randint(), repeat guesses with while True and stop with break and give higher or lower hints with if, elif and else. Next up: Project: Dice Roller. See you there.
