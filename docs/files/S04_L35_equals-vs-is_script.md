# Lecture 35: Double Equals vs Is

**Section 4: Interview Q&A: Basics**  ·  Video length 4:45  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 35: Double Equals vs Is. Mixing up double equals and is causes subtle bugs, and interviewers love to ask about it. Let's make the difference crystal clear.

## Slide 2 · What you'll learn · 0:18–0:38

By the end of this lecture you'll be able to: compare values with double equals and identity with is, explain why two equal lists are not the same object and use is for None checks.

## Slide 3 · The big idea · 0:38–1:17

Here's the interview question: what is the difference between double equals and is? Double equals compares values, so it asks, are they equal? The is operator compares identity, so it asks, are they the exact same object in memory? The key points: double equals checks for equal values. The is operator checks for the very same object. Use is for None checks, like x is None. And don't rely on is for numbers or strings.

## Slide 4 · Code walkthrough · 1:17–1:55

Let's look at the code. We make two lists, a and b, with the same numbers, and set c to a. A double equals b is True, because the values match. A is b is False, because they are two separate lists. A is c is True, because c is just another name for a. Then we check that value is None, and that the id of a equals the id of c.

## Slide 5 · Run it: the output · 1:55–2:17

Now let's run it. Here's what Python prints. True, False, then True. Equal values do not mean the same object. Then True for the None check, and True for the ids, because a and c are one object.

## Slide 6 · Tips and good habits · 2:17–2:47

A likely follow up: can you use is to compare numbers or strings? No. Python caches some small values, so is can give different answers for small and big numbers. Use double equals for values. And in one line: double equals asks if two values are equal, while is asks if they are the same object.

## Slide 7 · Remember this · 2:47–3:09

If you remember one thing from this lecture, make it this. Use double equals to compare values, and is to compare identity. Two equal lists can still be different objects. Use is mainly for None checks, like x is None.

## Slide 8 · Lab time · 3:09–4:22

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Equal but not the same: Create two dictionaries, p one and p two, that both hold the name Ada. Predict the answers, then print whether p one equals p two, and whether p one is p two. Exercise 2, Copy or alias?: Make a list called nums, then an alias that points to it, and a clone made with the copy method. Print three results on one line: does the clone equal nums, is the clone nums, and is the alias nums. Exercise 3, The right None check: Write a function called is missing that returns True only when the value is None. Test it on None, zero and an empty string. Notice that zero and the empty string are not missing. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:22–4:45

Great work. In this lecture you learned to compare values with double equals and identity with is, explain why two equal lists are not the same object and use is for None checks. Next up: Handling Missing Dictionary Keys. See you there.
