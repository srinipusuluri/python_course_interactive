# Lecture 16: K-Nearest Neighbors (KNN)

**Section 2: Machine Learning Algorithms**  ·  Video length 5:16  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 16: K-Nearest Neighbors (KNN). K nearest neighbors is the simplest idea in machine learning: you are probably like your closest neighbors. It powers similar-item lookups and simple recommendations, and it teaches you why distance and scale matter.

## Slide 2 · What you'll learn · 0:22–0:41

By the end of this lecture you'll be able to: explain how KNN classifies with a majority vote, measure the distance between two examples and see why scaling the features changes the answer.

## Slide 3 · The big idea · 0:41–1:29

Here's the idea. KNN classifies a new item by looking at the k most similar examples it has stored and taking the majority answer. There is no real training step. For a new fruit, it measures the straight-line distance to every stored fruit, using the weight and the smoothness. Then it picks the three closest and takes a vote. The key points: KNN simply stores the examples. It finds the k closest ones by distance. The majority label among them is the answer. And big numbers dominate the distance, so real projects scale the features first.

## Slide 4 · Code walkthrough (1/2) · 1:29–2:02

Let's look at the code. We import the K neighbors classifier. Each fruit has two measurements: its weight in grams and its skin smoothness from zero to ten. The first three are apples and the last three are oranges, and the names list holds the label for each fruit. We create the model with three neighbors, and fit simply remembers the data.

## Slide 5 · Code walkthrough (2/2) · 2:02–2:34

Now we describe a new fruit: one hundred fifty five grams, with a smoothness of eight. We put the two values into a list. Predict expects a list of rows, so we wrap the fruit in another list, and the result is also a list, so we take the first answer. Then we print the fruit and the predicted label.

## Slide 6 · Run it: the output · 2:34–2:56

Now let's run it. Here's what Python prints. The new fruit weighs one hundred fifty five grams and is very smooth, just like the apples. Its three nearest neighbors are all apples, so KNN labels it an apple.

## Slide 7 · Tips and good habits · 2:56–3:24

When should you use KNN? For recommendations and similar-item lookups on small datasets. It's very simple and needs no training. Watch out, though. It gets slow on large data, and it's sensitive to the choice of k and to scale. So scale your features, or large numbers will dominate the distance.

## Slide 8 · Remember this · 3:24–3:44

If you remember one thing from this lecture, make it this. KNN labels a new item with the majority answer of its k closest stored examples. Distance drives everything, so scale your features first.

## Slide 9 · Lab time · 3:44–4:54

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Measure the distance: Use math dot dist to print the distance from the new fruit to each stored fruit, rounded to two places, together with its name. Exercise 2, Vote of the nearest: Write a function called knn that sorts the stored fruits by distance, takes the k nearest names, and returns the majority with a Counter. Print the answer for two new fruits, with k equal to three. Exercise 3, Scale, then vote: Min max scale both columns so they run from zero to one. Scale the stored fruits and the new fruit the same way, then run the three nearest vote again. Does the answer for the light but smooth fruit change? Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:54–5:16

Great work. In this lecture you learned to explain how KNN classifies with a majority vote, measure the distance between two examples and see why scaling the features changes the answer. Next up: Support Vector Machine (SVM). See you there.
