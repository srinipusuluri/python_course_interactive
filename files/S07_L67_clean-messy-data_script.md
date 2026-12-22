# Lecture 67: Clean Messy Data

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 4:40  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 67: Clean Messy Data. Real data is never clean, and most of a data job is fixing it. Interviewers want to hear your steps and, even more, your reasons.

## Slide 2 · What you'll learn · 0:19–0:38

By the end of this lecture you'll be able to: remove duplicate rows from a dataset, fill missing values with the median or a label and verify the result and explain your choices.

## Slide 3 · The big idea · 0:38–1:22

Here's the interview question: you receive a messy dataset with duplicates and missing values. How do you clean it? The answer: load it into a pandas data frame and remove duplicate rows. Then handle missing values, by filling or dropping them, depending on the business rule. The key points: drop duplicates removes repeated rows. Fill missing numbers with the median, which is not pulled around by outliers. Fill missing text with a clear label like Unknown. And check is na dot sum to prove nothing is missing.

## Slide 4 · Code walkthrough · 1:22–1:58

Let's look at the code. We import pandas and build a small data frame with names, ages and cities. Bo appears twice, two ages are missing and one city is missing. First we drop the duplicate rows. Then we fill the missing ages with the median age, and the missing city with the word Unknown. We print the cleaned table, and finally the total count of missing values left.

## Slide 5 · Run it: the output · 1:58–2:23

Now let's run it. Here's what Python prints. This lesson needs pandas installed. The duplicate Bo row is gone, so the index jumps from one to three. Bo's age is now the median, twenty eight, and Cy's city says Unknown. Finally, zero missing values are left.

## Slide 6 · Tips and good habits · 2:23–2:54

A likely follow-up is, why fill instead of drop? Explain your reasons. Drop rows when they are few and not important, and fill when you can't lose data. Interviewers care more about your reasons than the exact method. To say it in one line: drop duplicates, fill missing values with a sensible default, then verify, and document your choices.

## Slide 7 · Remember this · 2:54–3:14

If you remember one thing from this lecture, make it this. Remove duplicate rows, fill missing values or drop them based on the business rule, then verify the result and explain why you chose it.

## Slide 8 · Lab time · 3:14–4:18

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Drop duplicate rows: The rows are a list of tuples, with one repeated row. Remove the duplicates while keeping the order, using dict dot from keys. Print the row count before and after. Exercise 2, Fill with the median: The ages list has missing values stored as None. Compute the median of the known ages with statistics dot median, replace each None with it, and print the new list. Exercise 3, Fill text, then verify: Replace each missing city with the word Unknown. Print the list of cities. Then print missing values left, and the number of None values in all the records. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:18–4:40

Great work. In this lecture you learned to remove duplicate rows from a dataset, fill missing values with the median or a label and verify the result and explain your choices. Next up: Validate User Input. See you there.
