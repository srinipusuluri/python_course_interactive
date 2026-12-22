# Lecture 66: Retry with Exponential Backoff

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 5:45  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 66: Retry with Exponential Backoff. Networks fail all the time, so every real system needs a safe way to try again. Interviewers ask this to see if you can retry without making things worse.

## Slide 2 · What you'll learn · 0:21–0:40

By the end of this lecture you'll be able to: retry a failing call a limited number of times, double the wait after each failure and re-raise the error after the last attempt.

## Slide 3 · The big idea · 0:40–1:28

Here's the interview question: a network call fails sometimes. How do you retry it with exponential backoff? The answer: wrap the call in a decorator that catches only the errors worth retrying, waits longer after each failure, and raises the error again after the last attempt. The wait doubles each time: the delay, then two times the delay, then four times. The key points: catch only retryable errors, like a connection error. Double the wait each time. Always set a maximum number of attempts. And raise again at the end, so callers see the error.

## Slide 4 · Code walkthrough (1/3) · 1:28–1:58

Let's look at the code. This first page only has the imports. We import time, so we can sleep between attempts. And we import wraps from functools. Wraps is a helper for decorators. It keeps the name and the docstring of the function we decorate, so error messages and help text still show the original function.

## Slide 5 · Code walkthrough (2/3) · 1:58–2:34

Next, the retry decorator. It takes the number of times and a base delay, and returns a decorator. The wrapper loops over the attempts. It tries the call, and returns the result if it works. On a connection error it prints the failure. If this was the last attempt, it raises the error again. Otherwise it sleeps, and the delay doubles each time. Below it, a state dictionary counts calls.

## Slide 6 · Code walkthrough (3/3) · 2:34–2:59

Finally, a flaky function, decorated with retry three times. Each call adds one to the counter. While the count is under three, it raises a connection error saying server busy. On the third call it returns OK. Then we print the result of calling flaky.

## Slide 7 · Run it: the output · 2:59–3:19

Now let's run it. Here's what Python prints. Attempt one failed, then attempt two failed, both with server busy. The third attempt works, so the decorator returns OK, and the caller never sees an error.

## Slide 8 · Tips and good habits · 3:19–3:51

A likely follow-up: only retry safe operations that give the same result when repeated, such as reading data. Retrying a payment could charge twice. In production, add a little random jitter, so clients don't all retry at once. To say it in one line: retry a limited number of times, wait longer each time, and raise the error at the end.

## Slide 9 · Remember this · 3:51–4:12

If you remember one thing from this lecture, make it this. Retry only the errors worth retrying, a limited number of times, waiting longer after each failure, and raise the error again after the last attempt.

## Slide 10 · Lab time · 4:12–5:23

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Backoff delays: With a base delay of half a second, predict the wait before each of four retries, when the delay doubles every time. Print the list of delays. Exercise 2, A simple retry loop: Write a function called call with retry that calls a function up to a number of times, returns its result, and raises the connection error again on the last attempt. Try it with five tries and print the result and the call count. Exercise 3, Give up after the limit: The function always down always fails. Call it through call with retry with two tries, inside a try and except block. Print gave up after, the number of calls, and the error message. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 5:23–5:45

Great work. In this lecture you learned to retry a failing call a limited number of times, double the wait after each failure and re-raise the error after the last attempt. Next up: Clean Messy Data. See you there.
