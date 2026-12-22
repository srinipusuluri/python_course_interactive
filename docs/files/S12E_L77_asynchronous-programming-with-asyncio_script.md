# Lecture 77: Asynchronous Programming with asyncio

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:09  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 77: Asynchronous Programming with asyncio. When a program waits on many network calls, waiting one by one is slow. With async and await, Python starts them all and handles each one as it finishes.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: define coroutines with async def and pause with await, run several coroutines together with asyncio.gather and start an async program with asyncio.run.

## Slide 3 · The big idea · 0:42–1:12

async def defines a coroutine and await pauses it until another coroutine finishes. While one task waits, others can run, which is great for many network calls. Here are the key points. async def creates a coroutine. await pauses until a result is ready. gather runs tasks together, keeps order. asyncio.run(main()) starts it all.

## Slide 4 · Code walkthrough · 1:12–1:49

Let's look at the code. fetch is a coroutine because it uses async def. It awaits asyncio sleep to pretend it is waiting on the network, then returns a message. In main, asyncio gather starts three fetches at the same time, each with a different wait. Even though C finishes first, gather returns the results in the order we passed them in. Finally, asyncio run starts the main coroutine.

## Slide 5 · Run it: the output · 1:49–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: gather returned one list with three results. Results are listed A, B, C, the order we passed.

## Slide 6 · Tips and good habits · 2:09–2:32

A quick tip: This page runs code with top-level await. In a normal script wrap it as asyncio.run(main()). And a good habit to build: await can only be used inside async def (or top-level in this browser runner).

## Slide 7 · Remember this · 2:32–2:48

If you remember one thing from this lecture, make it this. async def defines a coroutine and await pauses it until another coroutine finishes.

## Slide 8 · Lab time · 2:48–3:46

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, First coroutine: Write async def greet(name) that awaits asyncio.sleep(0) and returns "Hi " + name. Run it with asyncio.run and print the result for "Ana". Exercise 2, Gather three: Write async def main() that uses asyncio.gather to double 1, 2 and 3 at the same time. Print the list of results and their sum. Exercise 3, Finish order vs result: Make job(name, delay) append name to finished after sleeping, then return name. Gather a 0.03, b 0.01 and c 0.02. Print the gather result, then finished. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:46–4:09

Great work. In this lecture you learned to define coroutines with async def and pause with await, run several coroutines together with asyncio.gather and start an async program with asyncio.run. Next up: The asyncio Event Loop. See you there.
