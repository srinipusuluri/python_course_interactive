# Lecture 94: The Iterator Pattern

**Section 12F: Design Patterns**  ·  Video length 3:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 94: The Iterator Pattern. A for loop should work on your own classes too, without callers knowing how the data is stored. The Iterator pattern hands out items one at a time.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: explain how an iterator hides the way items are stored, make a class loopable with __iter__ and yield and write a class iterator with __iter__ and __next__.

## Slide 3 · The big idea · 0:43–1:08

Iterator is a behavioral pattern that visits items one at a time without exposing how they are stored. Here are the key points. Visit items one at a time. The for loop calls __iter__. yield makes __iter__ a generator. Storage details stay hidden.

## Slide 4 · Code walkthrough · 1:08–1:45

Let's look at the code. Playlist keeps its songs in a list, and the add method appends one. The double underscore iter method is what a for loop calls. Inside, it loops over the songs and yields them one at a time, which makes it a generator. We create a playlist, add Intro and Outro, and then loop over the playlist object itself. Each song prints on its own line.

## Slide 5 · Run it: the output · 1:45–2:04

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Songs print in the order they were added. The loop runs over playlist, not playlist.songs.

## Slide 6 · Tips and good habits · 2:04–2:24

A quick tip: Use it to make your own class work in a for loop. And a good habit to build: A generator with yield is the easiest way to write an iterator.

## Slide 7 · Remember this · 2:24–2:42

If you remember one thing from this lecture, make it this. Iterator is a behavioral pattern that visits items one at a time without exposing how they are stored.

## Slide 8 · Lab time · 2:42–3:29

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Loop a team: Give Team an __iter__ method that yields each member. Loop over the team and print each name. Exercise 2, Countdown: Write Countdown(start) whose __iter__ yields numbers from start down to 1. Print list(Countdown(4)). Exercise 3, Manual __next__: Write EvenNumbers(limit) with __iter__ returning self and __next__ giving 0, 2, 4 and so on up to limit, then raising StopIteration. Print list(EvenNumbers(6)). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:29–3:54

Great work. In this lecture you learned to explain how an iterator hides the way items are stored, make a class loopable with __iter__ and yield and write a class iterator with __iter__ and __next__. Next up: The Template Method Pattern. See you there.
