# Lecture 63: Remove Duplicates, Keep Order

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 4:45  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 63: Remove Duplicates, Keep Order. Removing duplicates sounds easy, until the interviewer adds: and keep the original order. This lecture gives you two clean answers and tells you when to use each.

## Slide 2 · What you'll learn · 0:20–0:38

By the end of this lecture you'll be able to: explain why set loses the original order, remove duplicates in order with dict.fromkeys and write the seen-set loop for full control.

## Slide 3 · The big idea · 0:38–1:23

Here's the interview question: how do you remove duplicates from a list while keeping the original order? The answer: a plain set removes duplicates but loses the order. Dictionaries keep insertion order, so dict dot from keys removes duplicates and keeps the first time each item appears. The key points: set removes duplicates but does not keep order. Dict dot from keys keeps the first of each. A loop with a seen set is the explicit version. And a key function lets you handle items that are not hashable.

## Slide 4 · Code walkthrough · 1:23–2:02

Let's look at the code. Our list has b, a, b, c and a. First we pass it to dict dot from keys and turn the result back into a list. Then the explicit version: an empty seen set and an empty result list. For each item, if we have not seen it yet, we add it to seen and append it to the result. Finally we check that both approaches keep the same values.

## Slide 5 · Run it: the output · 2:02–2:24

Now let's run it. Here's what Python prints. Both lines show b, a, c, which is the order each letter first appeared. The last line prints True, so the result has exactly the same unique values as the original list.

## Slide 6 · Tips and good habits · 2:24–2:54

A likely follow-up: ask whether order matters and whether the items are hashable. If order does not matter, a set is fine. If the items are dictionaries or lists, loop with a seen set over a hashable key. And to say it in one line: list of dict dot from keys removes duplicates and keeps the order.

## Slide 7 · Remember this · 2:54–3:14

If you remember one thing from this lecture, make it this. A set removes duplicates but loses the order. List of dict dot from keys removes duplicates and keeps the first time each item appears.

## Slide 8 · Lab time · 3:14–4:23

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Dedupe in one line: The list nums holds three, one, three, two, one. Predict, then print the list with duplicates removed in the original order, using dict dot from keys. Then print how many unique values there are. Exercise 2, The seen-set loop: Write a function called unique that keeps the first of each item, using a seen set and a result list. Use it on the word mississippi and print the letters joined together. Exercise 3, Dedupe by a key: Dictionaries are not hashable. Write a function called unique by that keeps the first item for each key. Remove duplicate people by their lowercase name, and print the names that are left. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:23–4:45

Great work. In this lecture you learned to explain why set loses the original order, remove duplicates in order with dict.fromkeys and write the seen-set loop for full control. Next up: Find the Most Common Words. See you there.
