# Lecture 23: Pandas DataFrames

**Section 10: Python Libraries**  ·  Video length 3:58  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 23: Pandas DataFrames. Spreadsheets and CSV files are everywhere. Pandas turns them into DataFrames you can clean, sort and summarise with a few short commands.

## Slide 2 · What you'll learn · 0:18–0:40

By the end of this lecture you'll be able to: load and inspect a table with read_csv(), head() and info(), find and fill missing values with isna() and fillna() and summarise data with sort_values(), groupby() and value_counts().

## Slide 3 · The big idea · 0:40–1:10

Pandas is used to work with tabular data. A DataFrame is a labeled two-dimensional table and a Series is a labeled one-dimensional sequence. This example shows ten commonly used tools. Here are the key points. A DataFrame is a labelled table. A single column is a Series. fillna() replaces missing values. groupby() summarises each group.

## Slide 4 · Code walkthrough · 1:10–1:48

Let's look at the code. We read a small CSV text into a DataFrame with read csv. head shows the first two rows, shape gives rows and columns, and info lists the column types. isna and sum count missing values, and fillna puts seventy into Sara's empty score. describe summarises the numbers. Then we sort by score, average the scores per city with groupby, and count each city with value counts.

## Slide 5 · Run it: the output · 1:48–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Sara's missing score is counted once, then filled with 70. Dallas averages 81.0 after the fill.

## Slide 6 · Tips and good habits · 2:08–2:28

A quick tip: Install with python -m pip install pandas. The example below illustrates the same ideas with built-in Python data. And a good habit to build: Pandas starter methods: pd.read_csv(), df.head(), df.describe().

## Slide 7 · Remember this · 2:28–2:42

If you remember one thing from this lecture, make it this. Pandas helps load, inspect, transform and analyze structured data.

## Slide 8 · Lab time · 2:42–3:33

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Build a table: Make a DataFrame with names Ana, Raj, Li and scores 88, 92, 79. Print the table, its shape, then the highest score. Exercise 2, Fill and sort: Fill the missing price with 0 using fillna, then print the table sorted by price from highest to lowest. Exercise 3, Sales by city: Print the total sales for each city with groupby, then how many rows each city has with value_counts. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:33–3:58

Great work. In this lecture you learned to load and inspect a table with read_csv(), head() and info(), find and fill missing values with isna() and fillna() and summarise data with sort_values(), groupby() and value_counts(). Next up: Charts with Matplotlib. See you there.
