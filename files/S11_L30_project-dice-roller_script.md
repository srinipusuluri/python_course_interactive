# Lecture 30: Project: Dice Roller

**Section 11: Beginner Projects**  ·  Video length 4:05  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 30: Project: Dice Roller. Board games need dice, and Python can roll as many as you like. This project rolls virtual dice, keeps every result in a list and adds them up.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: roll a die with random.randint(1, 6), store each roll in a list with append() and total the rolls with sum() and check for bad input.

## Slide 3 · The big idea · 0:42–1:11

Roll one or more virtual dice. The program asks how many dice to roll, generates values from 1 to 6, and calculates the total. Here are the key points. randint(1, 6) can return 1 or 6. A for loop rolls one die per pass. append() saves each result. sum(rolls) adds the whole list.

## Slide 4 · Code walkthrough · 1:11–1:48

Let's look at the code. We import random and ask how many dice to roll, turning the answer into a number. If the count is below one we print a warning. Otherwise we make an empty list called rolls. The for loop runs once per die, picks a value from one to six, and appends it. At the end we print the list of dice and their total using sum.

## Slide 5 · Run it: the output · 1:48–2:10

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The list shows one value per die you asked for. The total is the sum of the values in the list.

## Slide 6 · Tips and good habits · 2:10–2:33

A quick tip: Try rolling 2 dice, then 5. Why does the possible total change? And a good habit to build: randint(1, 6) includes both 1 and 6. A list stores each roll so you can calculate the total.

## Slide 7 · Remember this · 2:33–2:48

If you remember one thing from this lecture, make it this. This project combines input, random.randint(), for loops, lists, and sum().

## Slide 8 · Lab time · 2:48–3:41

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Total fixed rolls: Given rolls = [2, 5, 1, 6], print the total, the highest roll and how many dice there are. Exercise 2, Seeded roll: After random.seed(1), roll 4 dice with random.randint(1, 6), saving them in a list. Print the list and the total. Exercise 3, Count each face: After random.seed(3), roll one die 30 times. Count how often each face from 1 to 6 appears and print one line per face, like 1: 4. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:41–4:05

Great work. In this lecture you learned to roll a die with random.randint(1, 6), store each roll in a list with append() and total the rolls with sum() and check for bad input. Next up: Project: Rock Paper Scissors. See you there.
