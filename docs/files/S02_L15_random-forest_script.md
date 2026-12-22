# Lecture 15: Random Forest

**Section 2: Machine Learning Algorithms**  ·  Video length 5:55  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 15: Random Forest. One tree can be fooled by a few odd examples, but a crowd of trees is much harder to fool. Random forests are one of the most reliable models for everyday tabular data.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: explain why many voting trees beat one tree, read feature importance to see what mattered and build a bootstrap sample and a majority vote.

## Slide 3 · The big idea · 0:42–1:33

Here's the idea. A random forest trains many decision trees on random parts of the data and lets them vote. Here the trees predict whether a student will pass an exam. Each tree gets its own random sample of rows, picked with repeats allowed, and at each split it looks at only a few random features. So the trees differ, and their mistakes tend to cancel out. The key points: each tree learns from a random sample. Each split looks at a few random features. The trees vote and the majority wins. And feature importance shows which facts the forest relied on.

## Slide 4 · Code walkthrough (1/3) · 1:33–2:06

Let's look at the code. We import numpy, the random forest classifier and train test split. With a fixed seed we make three hundred practice students: hours of study, hours of sleep, attendance, and shoe size, which should not matter at all. Each student gets points from studying, sleeping and attending, plus a little random noise, and anyone above eighty seven points passes.

## Slide 5 · Code walkthrough (2/3) · 2:06–2:38

Next we stack the four columns into one table, and keep a quarter of the students aside for testing. We build a forest of one hundred trees and fit it on the training students. Then we print the test accuracy. Finally we sort the feature importances from largest to smallest and print each one as a percentage, to see what mattered.

## Slide 6 · Code walkthrough (3/3) · 2:38–3:09

Now we describe a new student: seven hours of study, eight hours of sleep, ninety percent attendance, and shoe size eight. We ask the forest for the probability of each class, which is the share of the vote, and for the predicted answer. Then we print the student, the answer, and how much of the vote it got.

## Slide 7 · Run it: the output · 3:09–3:35

Now let's run it. Here's an example of what Python prints. The forest gets about eighty nine percent of the test students right. Notice that study hours matter most, and shoe size barely matters at all. Our new student passes with ninety eight percent of the vote.

## Slide 8 · Tips and good habits · 3:35–4:01

When should you use a random forest? When you predict from many mixed facts, like exam results, fraud or churn. It's usually more accurate and steadier than one tree, and it shows what mattered. Watch out, though. It's slower than a single tree, and much harder to explain.

## Slide 9 · Remember this · 4:01–4:23

If you remember one thing from this lecture, make it this. A random forest trains many different trees on random samples of the data, and lets them vote. The crowd is steadier, and usually more accurate, than any single tree.

## Slide 10 · Lab time · 4:23–5:33

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count the votes: Seven trees voted, five for pass and two for fail. Use a Counter to print the winning answer, and its share of the vote as a whole percent. Exercise 2, A bootstrap sample: Seed the random module with one, then use random dot choices to pick a sample of the same size, with repeats allowed. Print the sample, and how many different rows it contains. Exercise 3, A tiny forest: Three tiny trees each ask one question: study at least five hours, sleep at least seven hours, and attendance at least eighty percent. Write a function called forest that returns the majority vote, and test it on the three students given. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 5:33–5:55

Great work. In this lecture you learned to explain why many voting trees beat one tree, read feature importance to see what mattered and build a bootstrap sample and a majority vote. Next up: K-Nearest Neighbors (KNN). See you there.
