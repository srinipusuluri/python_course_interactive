# Lecture 24: Charts with Matplotlib

**Section 10: Python Libraries**  ·  Video length 4:23  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 24: Charts with Matplotlib. A good chart shows in a second what a table of numbers hides. Matplotlib is the classic Python library for drawing line, bar, scatter and histogram charts.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: draw line, bar, scatter and histogram charts with pyplot, label charts with titles, axis names and legends and arrange several charts in one figure with subplots.

## Slide 3 · The big idea · 0:43–1:12

Matplotlib creates charts and visualizations. pyplot is its commonly used plotting interface. This example shows ten commonly used functions, and the charts appear below the output. Here are the key points. import matplotlib.pyplot as plt. plot() for lines, bar() for bars. subplot(2, 2, n) picks a grid cell. plt.show() displays the figure.

## Slide 4 · Code walkthrough · 1:12–1:53

Let's look at the code. We have four months and their sales. figure makes a new canvas, and subplot splits it into a two by two grid. In the first cell, plot draws a line with a title and a legend. The second cell holds a bar chart with axis labels. The third is a scatter chart of dots, and the fourth is a histogram. tight layout tidies the spacing, show displays it, and we print a message.

## Slide 5 · Run it: the output · 1:53–2:14

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The only text output is Drew 4 charts. The four charts appear as a picture, not as text.

## Slide 6 · Tips and good habits · 2:14–2:37

A quick tip: Install with python -m pip install matplotlib. The browser runner shows a text preview; run the actual plotting code in Colab or Jupyter. And a good habit to build: Matplotlib starter methods: plt.plot(), plt.bar(), plt.show().

## Slide 7 · Remember this · 2:37–2:52

If you remember one thing from this lecture, make it this. Matplotlib turns data into charts that help people see patterns.

## Slide 8 · Lab time · 2:52–3:58

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Line chart facts: Plot y = [2, 4, 6] against x = [1, 2, 3], set the title "Growth", then print the title and the y values as plain integers. Exercise 2, Bar chart check: Draw bars for A, B, C with heights 5, 3, 7 and set the x label "Team". Print the number of bars, their heights as integers, and the x label. Exercise 3, Grid of charts: Make a 2 by 2 subplots grid, title the cells Line, Bar, Scatter, Hist and print the grid shape and titles. Save to an io.BytesIO PNG and print whether it starts with the PNG signature. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:58–4:23

Great work. In this lecture you learned to draw line, bar, scatter and histogram charts with pyplot, label charts with titles, axis names and legends and arrange several charts in one figure with subplots. Next up: Machine Learning with Scikit-learn. See you there.
