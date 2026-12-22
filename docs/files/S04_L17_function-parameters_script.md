# Lecture 17: Function Parameters

**Section 4: Functions**  ·  Video length 3:18  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:15

Welcome to lecture 17: Function Parameters. A greeting function that only ever says hello to one person isn't very useful. Parameters fix that.

## Slide 2 · What you'll learn · 0:15–0:32

By the end of this lecture you'll be able to: add parameters to a function, pass arguments by position and by keyword and give a parameter a default value.

## Slide 3 · The big idea · 0:32–1:01

Parameters are names in a function definition. Arguments are the actual values passed when the function is called. Parameters let one function work with different inputs. Here are the key points. Parameters are names in the def line. Arguments are the values you pass in. greeting="Hello" sets a default. Keyword arguments make calls clearer.

## Slide 4 · Code walkthrough · 1:01–1:26

Let's look at the code. greet now takes two parameters: name, and greeting with a default of Hello. The first call passes only Maya, so greeting uses its default. The second call passes greeting by keyword, so it says Welcome instead.

## Slide 5 · Run it: the output · 1:26–1:44

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Same function, two different results. The default is used only when no value is passed.

## Slide 6 · Tips and good habits · 1:44–2:02

A quick tip: You'll meet four kinds of parameters: positional, default, keyword and variable-length (*args). And a good habit to build: Use defaults for optional values and keyword arguments for clarity.

## Slide 7 · Remember this · 2:02–2:14

If you remember one thing from this lecture, make it this. Parameters make functions reusable with different data.

## Slide 8 · Lab time · 2:14–2:59

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Area of a rectangle: Define area(width, height) that prints the area. Call it with 4 and 5. Exercise 2, Default power: Define power(base, exp=2) that prints base ** exp. Call power(3) and power(2, exp=5). Exercise 3, Order line: Define order(item, qty=1, size="M") that prints like 2 x Tee (L). Call it as order("Tee", 2, "L") and order("Cap"). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 2:59–3:18

Great work. In this lecture you learned to add parameters to a function, pass arguments by position and by keyword and give a parameter a default value. Next up: Return Values. See you there.
