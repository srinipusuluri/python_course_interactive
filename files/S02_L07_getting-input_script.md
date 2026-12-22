# Lecture 7: Getting Input

**Section 2: Input & Decisions**  ·  Video length 3:35  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:14

Welcome to lecture 7: Getting Input. So far our programs talk. Now they'll listen, by reading what the user types.

## Slide 2 · What you'll learn · 0:14–0:33

By the end of this lecture you'll be able to: ask the user a question with input(), know that input() always returns a string and convert text to numbers with int() and float().

## Slide 3 · The big idea · 0:33–1:03

input() reads text entered by a user and returns it as a string. Convert the result with int() or float() when you need numeric calculations. Here are the key points. input("prompt") shows a prompt and waits. The answer comes back as a str. int() and float() turn text into numbers. Convert before you do any math.

## Slide 4 · Code walkthrough · 1:03–1:37

Let's look at the code. The first input call shows Your name and waits. Whatever the user types is stored in name. The second input reads the age, but it arrives as text, even if it looks like a number. int converts that text into a whole number. Now age plus one works, and we print a greeting and next year's age.

## Slide 5 · Run it: the output · 1:37–1:55

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The prompts appear, then the user's answers. age + 1 works only because of int().

## Slide 6 · Tips and good habits · 1:55–2:15

A quick tip: In a terminal, input() shows your prompt and waits until you type an answer and press Enter. And a good habit to build: input() returns a string—even when the user types digits.

## Slide 7 · Remember this · 2:15–2:29

If you remember one thing from this lecture, make it this. Input lets a program receive information from the person using it.

## Slide 8 · Lab time · 2:29–3:14

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Greeting: Ask for the user's favorite food and print: I like <food> too! Exercise 2, Add two numbers: Ask for two whole numbers, convert them with int(), and print their sum. Exercise 3, Price with tax: Ask for a price (it may have decimals). Use float() and print the price with 8% tax, to two decimals. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:14–3:35

Great work. In this lecture you learned to ask the user a question with input(), know that input() always returns a string and convert text to numbers with int() and float(). Next up: Formatting Output. See you there.
