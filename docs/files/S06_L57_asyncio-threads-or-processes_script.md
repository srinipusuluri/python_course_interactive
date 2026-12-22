# Lecture 57: Asyncio, Threads or Processes?

**Section 6: Interview Q&A: Complex**  ·  Video length 5:00  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 57: Asyncio, Threads or Processes?. Choosing the right concurrency tool is a favorite senior interview question. A clear rule of thumb will help you answer it, and help you design faster programs.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: match each kind of work to the right tool, run several waits at once with asyncio.gather and explain how await hands control to the event loop.

## Slide 3 · The big idea · 0:41–1:27

Here's the interview question: when would you use asyncio, threading or multiprocessing? Here's the answer. Use asyncio for large numbers of input and output waits, like web requests or sockets. It runs in one thread and switches tasks at each await. Use threading for input and output work with libraries that block. Use multiprocessing for CPU-bound work, because each process has its own interpreter and its own GIL. The key points: asyncio for many waits, threads for blocking libraries, processes for heavy computing. And always choose the simplest tool that fits.

## Slide 4 · Code walkthrough · 1:27–2:07

Let's look at the code. call api is an async function. It awaits asyncio dot sleep to pretend it's waiting on the network. Call one waits the longest, and call three the shortest. The main function uses asyncio dot gather to start all three calls at once and wait for them together. Then it prints the results. In this lesson we await main directly, but in a normal script you would call asyncio dot run with main.

## Slide 5 · Run it: the output · 2:07–2:29

Now let's run it. Here's what Python prints: a list with response one, response two and response three. Notice the order. Call three finished first, but gather still returns the results in the order we made the calls.

## Slide 6 · Tips and good habits · 2:29–2:57

A likely follow-up: what does await actually do? It pauses the current task and hands control back to the event loop, so other tasks can run while this one waits. And to say it in one line: asyncio for many waits, threads for blocking input and output, and processes for heavy CPU work.

## Slide 7 · Remember this · 2:57–3:19

If you remember one thing from this lecture, make it this. Use asyncio for many waits in one thread, threads for blocking input and output libraries, and processes for heavy CPU work. Pick the simplest tool that fits.

## Slide 8 · Lab time · 3:19–4:36

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Pick the right tool: Write a function called choose that returns asyncio for a thousand API calls, threads for blocking uploads, and processes for image resizing. Print each job and its tool. Exercise 2, Gather keeps the order: Write an async function called fetch that sleeps a hundredth of a second times n, and returns n times ten. Gather fetch of three, one and two inside asyncio dot run, and print the list. Predict the order first. Exercise 3, Finish order vs result order: Write an async function called job that sleeps for a delay, adds its name to a list called finished, and returns the name. Gather jobs A, B and C with delays of six, two and four hundredths of a second. Print the finish order, then the results. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:36–5:00

Great work. In this lecture you learned to match each kind of work to the right tool, run several waits at once with asyncio.gather and explain how await hands control to the event loop. Next up: Late Binding in Closures. See you there.
