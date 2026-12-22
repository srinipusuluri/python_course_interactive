# Lecture 84: Profiling and Optimization

**Section 12E: Advanced Execution & Architecture**  ·  Video length 3:46  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 84: Profiling and Optimization. Guessing where code is slow usually goes wrong. Profiling measures it for you, so you spend your effort only on the parts that really matter.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: time small code snippets with the timeit module, find costly function calls with cProfile and pstats and optimize only the parts that measurements point to.

## Slide 3 · The big idea · 0:41–1:05

Measure before you optimise. timeit times small snippets and cProfile shows which functions use the most time. Here are the key points. Measure first, then optimize. timeit runs a snippet many times. cProfile counts calls per function. Comprehensions often beat append loops.

## Slide 4 · Code walkthrough · 1:05–1:42

Let's look at the code. timeit runs each snippet two thousand times. The first snippet builds a list with a loop and append, and the second uses a list comprehension. We print both times. Next, fib is a slow recursive Fibonacci function. We switch on a cProfile profiler, call fib of fifteen, and switch it off. pstats reads the results, and we print how many times fib was called.

## Slide 5 · Run it: the output · 1:42–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: fib(15) called fib 1973 times in total. Your timings will differ from the example.

## Slide 6 · Tips and good habits · 2:01–2:16

A quick tip: Optimise only the slow parts that profiling points to. And a good habit to build: Measure first, then improve.

## Slide 7 · Remember this · 2:16–2:28

If you remember one thing from this lecture, make it this. Measure before you optimise.

## Slide 8 · Lab time · 2:28–3:22

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count calls: Profile countdown(50) with cProfile.Profile, load the results with pstats.Stats and print "countdown calls:" with the total number of countdown calls. Exercise 2, Cache to cut calls: Count calls with a calls dict. Run slow_fib(20), then fast_fib(20), a copy decorated with lru_cache that adds to calls["fast"]. Print both results and calls. Exercise 3, Rank the hot spots: Profile main() with cProfile. From pstats, print the name and total call count of parse, clean and report, busiest first. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:22–3:46

Great work. In this lecture you learned to time small code snippets with the timeit module, find costly function calls with cProfile and pstats and optimize only the parts that measurements point to. Next up: The Singleton Pattern. See you there.
