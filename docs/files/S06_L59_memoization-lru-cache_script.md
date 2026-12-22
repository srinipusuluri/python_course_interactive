# Lecture 59: Speed Up Recursion with Memoization

**Section 6: Interview Q&A: Complex**  ·  Video length 4:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 59: Speed Up Recursion with Memoization. A naive recursive Fibonacci can take forever. With one decorator we'll make it instant, and you'll learn a technique that shows up in many interviews.

## Slide 2 · What you'll learn · 0:20–0:39

By the end of this lecture you'll be able to: explain memoization and why it speeds things up, cache a recursive function with lru cache and read hits and misses with cache info.

## Slide 3 · The big idea · 0:39–1:23

Here's the interview question: how can you speed up a recursive function like Fibonacci? Here's the answer. Use memoization. Store the results of earlier calls, so each input is calculated only once. The lru cache decorator from functools does this in one line, and turns the slow, exponential Fibonacci into linear time. The key points: memoization saves each result. lru cache gives you that with one decorator. Fibonacci goes from exponential to linear time. And the arguments you cache must be hashable, like numbers, strings and tuples.

## Slide 4 · Code walkthrough · 1:23–2:02

Let's look at the code. We import lru cache from functools and put it on top of fib, with max size set to None, so the cache has no limit. fib returns n when n is below two. Otherwise it adds the two previous Fibonacci numbers. Because of the cache, each value is computed only once. We print fib of fifty, and then cache info, which reports the hits, the misses and the cache size.

## Slide 5 · Run it: the output · 2:02–2:27

Now let's run it. Here's what Python prints. First, fib of fifty, a number over twelve billion. Then the cache info: forty eight hits, fifty one misses, no max size, and fifty one items stored. Each value from zero to fifty was computed just once.

## Slide 6 · Tips and good habits · 2:27–2:59

A likely follow-up: how do you prove the cache works? Show cache info, with its hits and misses. And warn that an unbounded cache can use a lot of memory, so set a max size when inputs vary widely. To say it in one line: lru cache remembers the results of pure functions, so each input is computed only once.

## Slide 7 · Remember this · 2:59–3:19

If you remember one thing from this lecture, make it this. Memoization stores the results of earlier calls, so each input is calculated only once. And lru cache adds it with a single decorator.

## Slide 8 · Lab time · 3:19–4:32

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count the slow calls: Write a plain recursive function called slow fib that adds one to a global counter called calls every time it runs. Run slow fib of twenty, then print the result and the number of calls. Exercise 2, Add the cache: Write a function called fast fib with the lru cache decorator, that counts its calls in fast calls the same way. Run fast fib of twenty, and print the result and the number of calls. Exercise 3, Build your own memo: Write a function called memo fib that saves each answer in a dictionary called memo, and reuses it. Call it with thirty and an empty dictionary, then print the result and how many entries the dictionary holds. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:32–4:54

Great work. In this lecture you learned to explain memoization and why it speeds things up, cache a recursive function with lru cache and read hits and misses with cache info. Next up: Implement an LRU Cache. See you there.
