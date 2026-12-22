# Lecture 22: NumPy Arrays

**Section 10: Python Libraries**  ·  Video length 3:59  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 22: NumPy Arrays. Almost every data and AI library in Python stands on NumPy. Its arrays let you do maths on whole lists of numbers in one fast step.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: create arrays with np.array(), np.arange() and np.zeros(), reshape arrays and compute sums, means and maximums and filter and join arrays with conditions and concatenate.

## Slide 3 · The big idea · 0:41–1:11

NumPy is a foundational library for numerical computing. Its ndarray stores multi-dimensional arrays and supports fast vectorized operations. This example shows ten commonly used functions. Here are the key points. import numpy as np is the standard. Maths applies to every item at once. reshape() changes rows and columns. a[a > 15] keeps matching values.

## Slide 4 · Code walkthrough · 1:11–1:46

Let's look at the code. We make an array a with four numbers. arange counts from zero to ten in steps of two, zeros makes three zeros, and linspace gives five evenly spaced values between zero and one. reshape turns a into two rows of two. Then sum, mean and max summarise it. where finds the positions above fifteen, and concatenate adds fifty to the end.

## Slide 5 · Run it: the output · 1:46–2:07

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Integer arrays print without commas, like [10 20 30 40]. np.where() returns positions 1, 2 and 3, not values.

## Slide 6 · Tips and good habits · 2:07–2:29

A quick tip: Install with python -m pip install numpy. This lesson uses pure Python so it can run even before NumPy is installed. And a good habit to build: NumPy starter methods: np.array(), np.mean(), ndarray.reshape().

## Slide 7 · Remember this · 2:29–2:43

If you remember one thing from this lecture, make it this. NumPy makes numerical array operations concise and efficient.

## Slide 8 · Lab time · 2:43–3:36

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Array maths: Make a = np.array([3, 6, 9, 12]). Print a times 2, then the sum of a, then its shape. Exercise 2, Reshape and stats: Reshape np.arange(1, 7) into 2 rows and 3 columns. Print the grid, the column sums with axis=0, and the row means with axis=1. Exercise 3, Hot days: For temps, print the values above 80, then np.where labels "hot" or "ok" for each day, then how many days were above 80. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:36–3:59

Great work. In this lecture you learned to create arrays with np.array(), np.arange() and np.zeros(), reshape arrays and compute sums, means and maximums and filter and join arrays with conditions and concatenate. Next up: Pandas DataFrames. See you there.
