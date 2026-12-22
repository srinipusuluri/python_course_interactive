# Lecture 32: Project: Simple Calculator

**Section 11: Beginner Projects**  ·  Video length 4:07  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 32: Project: Simple Calculator. A calculator is a perfect first tool to build. You will put the maths inside a function and make sure dividing by zero never crashes the program.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: write a function that takes two numbers and an operator, choose the operation with if, elif and else and handle division by zero and unknown operators safely.

## Slide 3 · The big idea · 0:43–1:10

Create a calculator that accepts two numbers and an operator. A function performs the selected operation and handles division by zero safely. Here are the key points. calculate() returns the answer. float() accepts decimals like 2.5. Check second == 0 before dividing. Unknown operators get a clear message.

## Slide 4 · Code walkthrough · 1:10–1:46

Let's look at the code. The calculate function takes a first number, an operator and a second number. It checks the operator and returns the sum, difference, product or quotient. Before dividing, it checks for zero and returns a friendly message instead. Any other operator returns unknown operator. Below the function we read two numbers with float, read the operator with strip, and print what calculate returns.

## Slide 5 · Run it: the output · 1:46–2:06

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The result is 36.0 because float() makes decimals. The function returns the value and print shows it.

## Slide 6 · Tips and good habits · 2:06–2:28

A quick tip: Try each operator: +, -, *, and /. Then test division by zero. And a good habit to build: Keep the calculation logic in a function. Validate special cases such as division by zero.

## Slide 7 · Remember this · 2:28–2:45

If you remember one thing from this lecture, make it this. This project combines functions, parameters, return values, input conversion, and if / elif / else.

## Slide 8 · Lab time · 2:45–3:42

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Safe division: For each pair in pairs, print the first number divided by the second, or Cannot divide by zero. when the second is 0. Exercise 2, Operator table: Write calculate(first, operator, second) for + - * /. Print one line per operator for 12 and 3, like 12 + 3 = 15. Exercise 3, Run a paper tape: Each line in tape is like "10 + 5". Split it, convert the numbers with float(), and print the result, a divide-by-zero message or Unknown operator. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:42–4:07

Great work. In this lecture you learned to write a function that takes two numbers and an operator, choose the operation with if, elif and else and handle division by zero and unknown operators safely. Next up: Project: Countdown Timer. See you there.
