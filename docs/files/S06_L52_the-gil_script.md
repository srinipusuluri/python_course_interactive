# Lecture 52: What Is the GIL?

**Section 6: Interview Q&A: Complex**  ·  Video length 5:32  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 52: What Is the GIL?. The GIL comes up in almost every senior Python interview. If you can explain what it is and how it changes your choice between threads and processes, you will stand out.

## Slide 2 · What you'll learn · 0:22–0:40

By the end of this lecture you'll be able to: explain what the Global Interpreter Lock does, tell I/O-bound work apart from CPU-bound work and choose threads, asyncio or multiprocessing.

## Slide 3 · The big idea · 0:40–1:30

Here's the interview question: what is the GIL, and how does it affect threads? Here's the answer. The Global Interpreter Lock lets only one thread run Python bytecode at a time in CPython. Threads still help with work that waits, like network calls or disk reads, because the lock is released while a thread waits. But they don't speed up heavy calculations. The key points: one thread runs Python code at a time. The lock is released during input and output waits. Threads don't speed up CPU-bound work. So use multiprocessing for heavy computing, and asyncio for many connections.

## Slide 4 · Code walkthrough (1/2) · 1:30–2:09

Let's look at the code. We import ThreadPoolExecutor from concurrent futures. The choose function maps a kind of task to the right tool, using a small dictionary. Input and output work gets threads or asyncio, CPU work gets multiprocessing, and many connections get asyncio. The loop prints each task, lined up on the right, with its choice. Then fake io is a tiny function that doubles a number, standing in for a slow network call.

## Slide 5 · Code walkthrough (2/2) · 2:09–2:46

Next, we create a thread pool with two workers, inside a with block, so it shuts down cleanly. pool dot map runs fake io on one, two and three, and we turn the results into a list and print it. The results come back in the same order as the inputs. If threads can't start, for example in a browser, the except branch does the same work in a plain list comprehension.

## Slide 6 · Run it: the output · 2:46–3:14

Now let's run it. Here's what Python prints. First, three lines that match each kind of task to a tool: threads or asyncio for input and output, multiprocessing for CPU work, and asyncio for many connections. Then the thread pool prints two, four, six, in the same order as the inputs.

## Slide 7 · Tips and good habits · 3:14–3:42

A likely follow-up: is the GIL going away? Recent Python versions offer an optional free-threaded build, so mention that the topic is evolving. And to say it in one line: the GIL lets one thread run Python code at a time, so use threads for waiting, and processes for heavy CPU work.

## Slide 8 · Remember this · 3:42–4:05

If you remember one thing from this lecture, make it this. In CPython, the GIL lets only one thread run Python code at a time. Threads help when your program waits on input and output. Processes help with heavy CPU work.

## Slide 9 · Lab time · 4:05–5:10

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Classify the task: Write a function called pick tool that returns threads for io, processes for cpu, and asyncio for connections. Print each kind with its tool. Exercise 2, Threads keep the order: Use a thread pool executor with three workers to map a square function over one, two, three and four. Predict the output first, then print the results as a list. Exercise 3, Threads overlap waiting: Fake four input and output waits with time dot sleep of point two seconds. Time them one by one, then with four threads. Print the threaded results, and whether the threaded run took under half the time. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:10–5:32

Great work. In this lecture you learned to explain what the Global Interpreter Lock does, tell I/O-bound work apart from CPU-bound work and choose threads, asyncio or multiprocessing. Next up: Method Resolution Order and Super. See you there.
