# Lecture 69: Build a Rate Limiter

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 5:26  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 69: Build a Rate Limiter. Rate limiters protect every public API from overload and abuse. It's a favorite design question, and the core idea fits in one small class.

## Slide 2 · What you'll learn · 0:19–0:38

By the end of this lecture you'll be able to: keep recent call times in a deque, drop timestamps that fall outside the window and inject a fake clock to test time-based code.

## Slide 3 · The big idea · 0:38–1:24

Here's the interview question: design a simple rate limiter that allows at most N calls per time window. The answer: keep the timestamps of recent calls in a deque. On each request, remove timestamps that are older than the window. If fewer than N remain, allow the call and record it. Otherwise, reject it. The key points: a deque adds and removes at both ends quickly. Remove old timestamps on every request. Allow the call only if fewer than N remain. And injecting the clock makes it easy to test.

## Slide 4 · Code walkthrough (1/2) · 1:24–1:59

Let's look at the code. We import deque from collections. The Rate Limiter class stores the maximum calls, the period, and a clock function, plus an empty deque of call times. The allow method reads the current time. While the oldest call is outside the window, it pops it from the left. If there is still room, it records the time and returns True. Otherwise it returns False.

## Slide 5 · Code walkthrough (2/2) · 1:59–2:31

Now we test it without waiting. Fake time is a list holding one number, and the clock is a small lambda that reads it. The limiter allows two calls every ten seconds. We loop over the times zero, one, two, ten and eleven. Each time we set the fake time, then print the time and whether the call was allowed.

## Slide 6 · Run it: the output · 2:31–2:57

Now let's run it. Here's what Python prints. The calls at zero and one are allowed. At two, the window already has two calls, so it is rejected. At ten, the call from time zero has left the window, so calls at ten and eleven are allowed again.

## Slide 7 · Tips and good habits · 2:57–3:30

A likely follow-up is, how would you scale it? Keep one window per user, for example in a dictionary keyed by user. With many servers, move the counters into a shared store such as Redis, so every server sees the same limits. To say it in one line: a sliding window, which is a deque of timestamps where you drop the old ones.

## Slide 8 · Remember this · 3:30–3:52

If you remember one thing from this lecture, make it this. A sliding window rate limiter keeps recent call times in a deque, drops the old ones on each request, and allows a call only if fewer than N remain.

## Slide 9 · Lab time · 3:52–5:03

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Deque basics: Start with a deque holding one, two and three. Append four, then pop one item from the left. Predict, then print the deque as a list, and print the item at the front. Exercise 2, Drop old timestamps: The calls deque holds past call times. With the time now at fifteen and a period of ten, pop from the left while the oldest call is ten or more seconds old. Print the timestamps that are left. Exercise 3, Per-user limits: Write a function called allow that keeps a separate deque for each user in the windows dictionary, and allows one call every five seconds. Print the user, the time and the result for four sample requests. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:03–5:26

Great work. In this lecture you learned to keep recent call times in a deque, drop timestamps that fall outside the window and inject a fake clock to test time-based code. Next up: Logging vs Print in Production. See you there.
