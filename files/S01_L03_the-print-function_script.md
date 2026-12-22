# Lecture 3: The print() Function

**Section 1: First Steps**  ·  Video length 4:43  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:16

Welcome to lecture 3: The print() Function. print() is how your program talks to you. You'll use it in almost every lesson of this course.

## Slide 2 · What you'll learn · 0:16–0:32

By the end of this lecture you'll be able to: print text, numbers, booleans and collections, control layout with sep and end and build messages with f-strings.

## Slide 3 · The big idea · 0:32–1:13

print() displays information in the output area. It can display text, numbers, True/False, lists, variables and several values together. Text is placed inside quotation marks. Use sep and end to control the layout, and an f-string (f"...{variable}...") to put values inside a sentence. Here are the key points. Text goes inside quotes; numbers and variables do not. Commas print several values with a space between them. sep sets the separator, end sets what comes after. f"...{name}..." puts values inside a sentence.

## Slide 4 · Code walkthrough (1/3) · 1:13–1:36

Let's look at the code. Part one prints different kinds of values: text in quotes, a sum, a decimal, True and None. Part two stores a name and an age, then prints them with commas between values.

## Slide 5 · Code walkthrough (2/3) · 1:36–2:04

Let's keep going. Part three shows that lists and dictionaries print just as you wrote them. Part four changes the layout. sep puts a dash between values, and end keeps the next print on the same line. Backslash n starts a new line and backslash t adds a tab.

## Slide 6 · Code walkthrough (3/3) · 2:04–2:23

Let's keep going. Part five uses f-strings. Put f before the quotes and place variables or even calculations inside curly braces. Colon point two f shows two decimal places.

## Slide 7 · Run it: the output · 2:23–2:46

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 10 + 5 is calculated before printing, so you see 15. end="..." joins Loading and done on one line. {price:.2f} shows 19.50 with two decimals.

## Slide 8 · Tips and good habits · 2:46–3:15

A quick tip: Text inside quotes is a string. Values without quotes can be numbers or variables. Put f before the quotes to use { } placeholders. And a good habit to build: Use print() whenever you want to show a result or inspect a value. Prefer f-strings such as f"Hello {name}" when building messages.

## Slide 9 · Remember this · 3:15–3:31

If you remember one thing from this lecture, make it this. print() is Python's basic output function. f-strings are the easiest way to mix text and values.

## Slide 10 · Lab time · 3:31–4:25

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Introduce yourself: Store your name and favorite number in variables. Print one sentence with an f-string, for example: Hi, I'm Maya and my favorite number is 7. Exercise 2, Make a date: Print 2026, 12 and 15 as separate values so the output is 2026/12/15. Use sep. Exercise 3, Receipt line: Given item = "Notebook" and price = 3.5, print: Notebook costs $3.50 (two decimals). Then print Done on the same line as Processing... using end. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 4:25–4:43

Great work. In this lecture you learned to print text, numbers, booleans and collections, control layout with sep and end and build messages with f-strings. Next up: Variables. See you there.
