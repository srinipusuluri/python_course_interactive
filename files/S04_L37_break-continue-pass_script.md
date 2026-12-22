# Lecture 37: Break, Continue and Pass

**Section 4: Interview Q&A: Basics**  ·  Video length 4:36  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 37: Break, Continue and Pass. Break, continue and pass look simple, but interviewers use them to check how well you really understand loops, including the little known loop else.

## Slide 2 · What you'll learn · 0:19–0:37

By the end of this lecture you'll be able to: stop a loop early with break, skip one iteration with continue and use pass and a loop else block correctly.

## Slide 3 · The big idea · 0:37–1:21

Here's the interview question: what do break, continue and pass do? Break exits the nearest loop immediately. Continue skips the rest of the current iteration and moves to the next one. Pass does nothing at all. It is a placeholder where Python needs a statement. And a loop can have an else block, which runs only if the loop finished without hitting break. The key points: break stops the loop. Continue skips ahead. Pass does nothing. And the loop else runs only when there was no break.

## Slide 4 · Code walkthrough · 1:21–1:56

Let's look at the code. The first loop counts from one to seven. When n is two, continue skips the print. When n is five, break stops the whole loop. When n is three, pass does nothing, so three still prints. The second loop runs three times and never reaches its break, because n is never ten. So the else block runs and prints loop finished without break.

## Slide 5 · Run it: the output · 1:56–2:18

Now let's run it. Here's what Python prints. One, three and four. Two was skipped by continue, and five stopped the loop before it printed. Then the message from the else block, because the second loop never hit break.

## Slide 6 · Tips and good habits · 2:18–2:46

A strong extra point: mention the loop else feature, because it surprises many candidates. The else block runs only when the loop ends normally, not when break stops it. That is handy for search loops. And in one line: break stops the loop, continue jumps to the next iteration, and pass does nothing.

## Slide 7 · Remember this · 2:46–3:08

If you remember one thing from this lecture, make it this. Break exits the nearest loop, continue skips to the next iteration, and pass does nothing. And a loop's else block runs only if the loop never hit break.

## Slide 8 · Lab time · 3:08–4:15

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Find the first even number: Loop over the numbers three, seven, eight, five and ten. Use break to stop at the first even number, and print that number. Exercise 2, Skip the negatives: Add up only the positive numbers in the list four, minus two, five, minus one. Use continue to skip each negative number, then print the total. Exercise 3, Search with loop else: Write a function called find that loops over the items. If it finds the target, it prints found and the target, then breaks. Otherwise the loop's else block prints not found. Test it with three and nine on the list one, three, five. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:15–4:36

Great work. In this lecture you learned to stop a loop early with break, skip one iteration with continue and use pass and a loop else block correctly. Next up: Truthy and Falsy Values. See you there.
