# Lecture 78: The asyncio Event Loop

**Section 12E: Advanced Execution & Architecture**  ·  Video length 3:59  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 78: The asyncio Event Loop. Behind every async program sits an event loop. It decides which task runs next, and it lets you start background work and put time limits on slow jobs.

## Slide 2 · What you'll learn · 0:22–0:41

By the end of this lecture you'll be able to: describe how the event loop schedules coroutines, start background work with asyncio.create_task and set time limits on coroutines with asyncio.wait_for.

## Slide 3 · The big idea · 0:41–1:11

The asyncio event loop schedules coroutines and runs them whenever they are ready. create_task starts a coroutine in the background and wait_for adds a time limit. Here are the key points. get_running_loop() gives the active loop. create_task starts work in the background. wait_for(coro, timeout) adds a time limit. The loop switches tasks at each await.

## Slide 4 · Code walkthrough · 1:11–1:51

Let's look at the code. slow job sleeps for a whole second. Inside main, get running loop gives us the loop that runs this code, and we print that it is running. Next, create task starts a short sleep in the background that returns background ok, and awaiting the task prints it. Finally, wait for gives slow job only a tenth of a second, so it raises a timeout error, which we catch and report.

## Slide 5 · Run it: the output · 1:51–2:10

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The background task returned "background ok". slow_job was stopped before its 1 second sleep.

## Slide 6 · Tips and good habits · 2:10–2:27

A quick tip: Use asyncio.wait_for to stop tasks that take too long. And a good habit to build: The loop switches between tasks at each await.

## Slide 7 · Remember this · 2:27–2:43

If you remember one thing from this lecture, make it this. The asyncio event loop schedules coroutines and runs them whenever they are ready.

## Slide 8 · Lab time · 2:43–3:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Background task: In main(), start make_tea() with asyncio.create_task, print "boiling water" while it runs, then await the task and print its result. Exercise 2, Time limit: Run quick() and then slow() with asyncio.wait_for and a 0.05 second timeout. Print each result, or "slow timed out" when it times out. Exercise 3, Tasks take turns: Write worker(name): append name + "1" to log, await asyncio.sleep(0), append name + "2". Start workers A and B as tasks, await both, print log. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:37–3:59

Great work. In this lecture you learned to describe how the event loop schedules coroutines, start background work with asyncio.create_task and set time limits on coroutines with asyncio.wait_for. Next up: Type Hinting in Python. See you there.
