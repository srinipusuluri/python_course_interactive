# Lecture 70: Magic Methods and Operator Overloading

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 4:02  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 70: Magic Methods and Operator Overloading. Why does plus work on numbers, and len work on lists? Magic methods. Add them to your own classes, and your objects join in with Python's built-in syntax.

## Slide 2 · What you'll learn · 0:22–0:43

By the end of this lecture you'll be able to: give objects readable output with __str__ and __repr__, support + and == with __add__ and __eq__ and make objects work with len() and indexing.

## Slide 3 · The big idea · 0:43–1:06

Magic (dunder) methods such as __init__, __str__, __add__ and __len__ let your objects work with Python syntax and built-in functions. Here are the key points. print() calls __str__. repr() calls __repr__. a + b calls a.__add__(b). len(x) calls x.__len__().

## Slide 4 · Code walkthrough · 1:06–1:47

Let's look at the code. Money stores an amount. The str method gives the friendly form, with a dollar sign and two decimals, and the repr method gives a form for developers. The add method runs for the plus sign and returns a new Money object, and the eq method runs for double equals. Five fifty plus four fifty prints ten dollars. Next, Playlist defines the len method, so len of a playlist counts its songs and prints 3.

## Slide 5 · Run it: the output · 1:47–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: a + b printed $10.00 using __add__ and __str__. len() worked on a Playlist object and gave 3.

## Slide 6 · Tips and good habits · 2:08–2:26

A quick tip: __repr__ is for developers (debugging); __str__ is for readable output. And a good habit to build: Define the dunder method and Python calls it for you.

## Slide 7 · Remember this · 2:26–2:45

If you remember one thing from this lecture, make it this. Magic (dunder) methods such as __init__, __str__, __add__ and __len__ let your objects work with Python syntax and built-in functions.

## Slide 8 · Lab time · 2:45–3:38

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Add two vectors: Write Vector(x, y) with __add__ and a __repr__ returning "Vector(x, y)". Print Vector(1, 2) + Vector(3, 4). With no __str__, print() uses __repr__. Exercise 2, Compare by score: Give Player __eq__ and __lt__ that compare score. Print the names of sorted(players), then Player("X", 5) == Player("Y", 5). Exercise 3, A card container: Write Deck(cards) with __len__ and __getitem__. For d = Deck(["A", "K", "Q"]) print len(d), d[0], "K" in d and list(d). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:38–4:02

Great work. In this lecture you learned to give objects readable output with __str__ and __repr__, support + and == with __add__ and __eq__ and make objects work with len() and indexing. Next up: Dataclasses and Field Options. See you there.
