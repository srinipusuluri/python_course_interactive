# Lecture 76: Multiprocessing with Pool

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:10  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 76: Multiprocessing with Pool. Heavy number crunching can keep one CPU core busy while the others sit idle. Multiprocessing splits the work across several processes so every core can help.

## Slide 2 · What you'll learn · 0:20–0:42

By the end of this lecture you'll be able to: explain when to use processes instead of threads, map a function over inputs with a multiprocessing Pool and guard process code with if __name__ == "__main__".

## Slide 3 · The big idea · 0:42–1:11

multiprocessing runs work in separate processes, so CPU-heavy code can use several cores at once. A Pool maps a function over many inputs. Here are the key points. Processes can use separate CPU cores. Each process has its own memory. pool.map keeps results in input order. Always use the __main__ guard.

## Slide 4 · Code walkthrough · 1:11–1:49

Let's look at the code. square is a plain function that multiplies a number by itself. Everything else sits under the main guard, so child processes can import this file safely without starting more processes. Inside, we try to create a Pool with two worker processes, and pool map sends each number to a worker. If processes cannot start, the built in map does the same job. Finally we print the squares.

## Slide 5 · Run it: the output · 1:49–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Each number from 1 to 5 was squared. Results stayed in the same order as the input.

## Slide 6 · Tips and good habits · 2:09–2:32

A quick tip: Always put process-starting code under if __name__ == '__main__'. Browser Python cannot start processes, so this lesson falls back to map() there. And a good habit to build: Processes use separate memory; best for CPU-bound work.

## Slide 7 · Remember this · 2:32–2:49

If you remember one thing from this lecture, make it this. multiprocessing runs work in separate processes, so CPU-heavy code can use several cores at once.

## Slide 8 · Lab time · 2:49–3:45

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Cube with a Pool: Under an if __name__ == "__main__": guard, use Pool(2) and pool.map to cube the numbers 1 to 4, then print the list. Exercise 2, Count vowels in parallel: Under a __main__ guard, use a Pool to map count_vowels over words. Print a dictionary that pairs each word with its vowel count. Exercise 3, Many arguments: Under a __main__ guard, use pool.starmap to compute power for each pair. Print the results, then the results of pool.imap_unordered(abs, [-3, 1, -2]) sorted. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:45–4:10

Great work. In this lecture you learned to explain when to use processes instead of threads, map a function over inputs with a multiprocessing Pool and guard process code with if __name__ == "__main__". Next up: Asynchronous Programming with asyncio. See you there.
