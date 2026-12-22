# Lecture 31: Project: Rock Paper Scissors

**Section 11: Beginner Projects**  ·  Video length 4:03  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 31: Project: Rock Paper Scissors. Rock paper scissors is a classic for a reason. In this project you play it against the computer and practise lists, random choices and clear decision logic.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: let the computer choose a move with random.choice(), clean typed text with strip() and lower() and decide win, lose or tie with if, elif and else.

## Slide 3 · The big idea · 0:43–1:13

Play the classic game against the computer. The computer makes a random choice; your choice is compared with it to decide whether you win, lose, or tie. Here are the key points. choices lists the three valid moves. strip().lower() tidies the input. Check for invalid moves first. Same move on both sides is a tie.

## Slide 4 · Code walkthrough · 1:13–1:52

Let's look at the code. choices holds the three moves. We read the player's move and tidy it with strip and lower. The computer picks a move with random choice, and we print it. Then we decide. If the player's move is not in the list we ask again. If both moves match it is a tie. The long elif lists the three ways the player wins. Anything else means the computer wins.

## Slide 5 · Run it: the output · 1:52–2:11

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The computer's move is printed before the result. Rock beats scissors, so the player wins.

## Slide 6 · Tips and good habits · 2:11–2:32

A quick tip: Enter rock, paper, or scissors in lowercase. Try adding a best-of-three score as a next step. And a good habit to build: Normalize user input with strip().lower(). Validate it before comparing choices.

## Slide 7 · Remember this · 2:32–2:47

If you remember one thing from this lecture, make it this. This project practices lists, random.choice(), string normalization, and conditional logic.

## Slide 8 · Lab time · 2:47–3:39

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Tidy the move: Clean player = "  ROCK " with strip() and lower(). Print the clean move and whether it is in choices. Exercise 2, Winner function: Write winner(player, computer) returning tie, player or computer, using a dict of what each move beats. Print it for each pair in games. Exercise 3, Best of three: After random.seed(5), play three rounds with the player moves below against random.choice(choices). Print each round, then the final score. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:39–4:03

Great work. In this lecture you learned to let the computer choose a move with random.choice(), clean typed text with strip() and lower() and decide win, lose or tie with if, elif and else. Next up: Project: Simple Calculator. See you there.
