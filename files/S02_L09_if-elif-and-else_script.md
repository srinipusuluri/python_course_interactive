# Lecture 9: if, elif and else

**Section 2: Input & Decisions**  ·  Video length 3:58  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 9: if, elif and else. Real programs make decisions. Pass or fail, allowed or not. That's what if, elif and else are for.

## Slide 2 · What you'll learn · 0:17–0:34

By the end of this lecture you'll be able to: write if, elif and else blocks, combine conditions with and, or, not and use indentation to mark each block.

## Slide 3 · The big idea · 0:34–1:09

Conditional statements let a program choose which block to run. if checks the first condition, elif checks another if the earlier ones were False, and else handles everything left. Combine conditions with and, or, and not. Here are the key points. if runs its block when the condition is True. elif is checked only if earlier tests were False. else catches everything left. The first True condition wins.

## Slide 4 · Code walkthrough (1/2) · 1:09–1:33

Let's look at the code. score is 82. The first test, score at least 90, is False, so Python moves on. The elif test, score at least 70, is True, so it prints Grade B and skips the rest.

## Slide 5 · Code walkthrough (2/2) · 1:33–1:52

Let's keep going. Next, entry needs age at least 18 and an ID. Both are True, so entry is allowed. The last line uses not to flip False into True.

## Slide 6 · Run it: the output · 1:52–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Only one branch of an if/elif/else runs. and needs both sides True.

## Slide 7 · Tips and good habits · 2:09–2:32

A quick tip: Use parentheses when they make a complex condition easier to read. And a good habit to build: The first True condition wins. Remember: and needs both sides True, or needs just one, and not flips True and False.

## Slide 8 · Remember this · 2:32–2:46

If you remember one thing from this lecture, make it this. A conditional expression is the decision test used by if or while.

## Slide 9 · Lab time · 2:46–3:38

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Positive, negative or zero: With n = -4, print Positive, Negative or Zero using if, elif and else. Exercise 2, Grade calculator: With marks = 76, print A for 90 and above, B for 75-89, C for 60-74 and F below 60. Exercise 3, Weekend plan: With is_weekend = True and is_raining = False, print Go to the park only when it's the weekend and not raining. Otherwise print Stay home. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 3:38–3:58

Great work. In this lecture you learned to write if, elif and else blocks, combine conditions with and, or, not and use indentation to mark each block. Next up: The for Loop. See you there.
