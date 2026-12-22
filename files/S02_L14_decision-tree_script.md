# Lecture 14: Decision Tree

**Section 2: Machine Learning Algorithms**  ·  Video length 5:46  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 14: Decision Tree. A decision tree is one of the few models you can read like a flowchart. That makes it great for rules you must explain, such as approving a loan or deciding if you can play outside.

## Slide 2 · What you'll learn · 0:23–0:45

By the end of this lecture you'll be able to: explain how a tree splits data with yes or no questions, read the rules a trained tree has learned and measure how mixed a group is with Gini impurity.

## Slide 3 · The big idea · 0:45–1:39

Here's the idea. A decision tree asks a series of yes or no questions until it reaches an answer. Here it learns when you can play outside, using homework, temperature and rain. It starts with all twelve past days in one group, tries many questions, and keeps the one whose two groups are the purest. Then it repeats inside each mixed group. The key points: each question splits the data into two smaller groups. It keeps the question that makes the purest groups. A Gini impurity of zero means every answer in a group is the same. And export text prints the questions so you can read them.

## Slide 4 · Code walkthrough (1/2) · 1:39–2:14

Let's look at the code. We import the decision tree classifier and export text. Each row in days is one past day, with three numbers: raining, homework done, and the temperature. The first four days are dry with homework done, then come rainy days, days with unfinished homework, and two days that were too hot. The played list gives what happened on each day, in the same order.

## Slide 5 · Code walkthrough (2/2) · 2:14–2:46

Next we create the tree with a fixed random state, so it is the same every run, and fit it on the past days. Export text prints the questions the tree learned, using readable feature names. Then we describe today: not raining, homework done, and seventy eight degrees. Predict gives the answer, and we print today's values with the result.

## Slide 6 · Run it: the output · 2:46–3:12

Now let's run it. Here's what Python prints. Notice the tree. The first question is whether the homework was done. If not, the answer is no. Then it checks if it's too hot, and then if it's raining. For today, the answer is yes, you can play.

## Slide 7 · Tips and good habits · 3:12–3:41

When should you use a tree? When the rule must be explained, like approving a loan or troubleshooting a problem. You can read it, and it needs no scaling. Watch out, though. A very deep tree can memorize the examples instead of learning a rule, and small changes in the data can change the tree.

## Slide 8 · Remember this · 3:41–4:04

If you remember one thing from this lecture, make it this. A decision tree learns a chain of yes or no questions, always picking the question that splits the data into the purest groups. And you can read every rule it learns.

## Slide 9 · Lab time · 4:04–5:22

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, A tree by hand: Write a function called can play that follows the tree with if statements. The answer is no if the homework is not done, no if it's above ninety five degrees, no if it's raining, and yes otherwise. Test it on three days. Exercise 2, Gini impurity: Write a function called gini: one minus the sum of the squared share of each label. Print it, rounded to three places, for a pure group, an even group, and a group with one yes and three no answers. Exercise 3, Pick the best question: For the sample days, split once on raining and once on homework done. For each split, print the weighted Gini of the two groups. Then print the question with the lower value, because that split is purer. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:22–5:46

Great work. In this lecture you learned to explain how a tree splits data with yes or no questions, read the rules a trained tree has learned and measure how mixed a group is with Gini impurity. Next up: Random Forest. See you there.
