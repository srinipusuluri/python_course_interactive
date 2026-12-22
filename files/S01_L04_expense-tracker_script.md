# Lecture 4: Personal Expense Tracker

**Section 1: Python Projects**  ·  Video length 5:17  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 4: Personal Expense Tracker. Where does your money actually go? In this project we record a week of spending, add it up by category and draw a chart, which is the same pattern used in real data analysis.

## Slide 2 · What you'll learn · 0:23–0:43

By the end of this lecture you'll be able to: turn a list of records into a pandas DataFrame, total spending per category with groupby and save a bar chart of the totals with matplotlib.

## Slide 3 · The big idea · 0:43–1:26

Here's the idea. We record expenses, calculate totals and see where the money goes, with a table and a chart. Each purchase has a date, a category and an amount. The key points: a list of dictionaries becomes a pandas DataFrame, which is a table. The sum method adds up a whole column in one call. Group by splits the rows into categories and totals each one separately. And plot with save fig turns those totals into a bar chart saved as an image file.

## Slide 4 · Code walkthrough (1/2) · 1:26–2:02

Let's look at the code. We import pandas for tables and matplotlib for charts. The line with Agg tells matplotlib to draw into a file, so no window is needed. Next comes our data: a list of five purchases, each one a dictionary with a date, a category and an amount. We turn that list into a DataFrame, and convert the date text into real dates with to datetime.

## Slide 5 · Code walkthrough (2/2) · 2:02–2:37

Now the analysis. We add up the amount column and print the total, rounded to two places. Then we group the rows by category, sum the amounts in each group, and sort from biggest to smallest. We print that result. Finally we draw it as a bar chart with a title, label the y axis in dollars, tidy the layout, and save it as expenses dot png.

## Slide 6 · Run it: the output · 2:37–3:01

Now let's run it. Here's what Python prints. First the total, one hundred four dollars and fifty cents. Then the totals per category, biggest first, with Food at the top. The last line tells us the bar chart was saved as expenses dot png.

## Slide 7 · Tips and good habits · 3:01–3:35

A few project facts. This is a beginner project that uses pandas and matplotlib, which you install with pip. It prints a report and saves a chart, with no internet needed. And a good habit: keep your data outside the code. Next, try saving the expenses in a CSV file and loading them with read CSV, so you can add purchases without editing the program.

## Slide 8 · Remember this · 3:35–3:57

If you remember one thing from this lecture, make it this. Put your records in a table, group them by category, and sum each group. Group by, then sum, is the pattern behind most spending and sales reports.

## Slide 9 · Lab time · 3:57–4:55

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Total the spending: Using the expenses list, add up all the amounts with sum, and print the word Total followed by the total, rounded to two places. Exercise 2, Group by category: Without pandas, build a dictionary that totals the amount for each category. Print each category and its total, with the biggest total first. Exercise 3, Text bar chart: Draw a bar chart in plain text. For each category, biggest first, print the name padded to ten characters, then one hash sign for every full five dollars. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:55–5:17

Great work. In this lecture you learned to turn a list of records into a pandas DataFrame, total spending per category with groupby and save a bar chart of the totals with matplotlib. Next up: Text-to-Speech Converter. See you there.
