# Lecture 19: K-Means Clustering

**Section 2: Machine Learning Algorithms**  ·  Video length 4:58  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 19: K-Means Clustering. So far every model had the right answers to learn from. K-Means is different: it finds groups in data that has no labels at all, which is exactly what you need for customer segments.

## Slide 2 · What you'll learn · 0:22–0:40

By the end of this lecture you'll be able to: explain how K-Means finds groups without labels, assign points to the nearest centre and move centres and repeat until nothing changes.

## Slide 3 · The big idea · 0:40–1:24

Here's the idea. K-Means groups similar points into k clusters without any labels. This is unsupervised learning. We choose the number of groups, here three, and place three starting centres. Every customer joins the nearest centre. Then each centre moves to the average of its customers, and we repeat until nothing changes. The key points: it's unsupervised, so the data has no labels. You choose k before training. Each point joins its nearest centre. And the centres move to the average of their points, then we repeat.

## Slide 4 · Code walkthrough (1/2) · 1:24–1:57

Let's look at the code. We import the KMeans clustering tool. Each customer has two numbers: visits per month and average spend in dollars. We have nine customers with different shopping habits, and no labels, so the model has to find the groups itself. Then we choose three groups, and describe a new customer with three visits and twenty four dollars of spend.

## Slide 5 · Code walkthrough (2/2) · 1:57–2:28

Next we create the model with three clusters. N init equal to ten tries ten starting positions and keeps the best. Fit predict gives each customer a group number. The loop collects the customers in each group and prints them. Group numbers are just names, and their order has no meaning. Finally we predict the new customer's group.

## Slide 6 · Run it: the output · 2:28–2:52

Now let's run it. Here's what Python prints. K-Means found three clear groups: frequent visitors, big spenders, and occasional low spenders. The new customer, with three visits and twenty four dollars, joins the occasional shoppers. Your group numbers might be in a different order.

## Slide 7 · Tips and good habits · 2:52–3:16

When should you use K-Means? For customer segments, grouping documents, or reducing the colors in an image. It's simple and fast. Watch out, though. You must choose the number of groups yourself. And spend has much bigger numbers than visits, so scaling usually helps.

## Slide 8 · Remember this · 3:16–3:38

If you remember one thing from this lecture, make it this. K-Means finds k groups without labels. Each point joins its nearest centre, each centre moves to the average of its points, and this repeats until nothing changes.

## Slide 9 · Lab time · 3:38–4:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Join the nearest centre: Write a function called nearest that returns the index of the closest centre, using math dot dist. Print the group number for every customer. Exercise 2, Move the centres: Write a function called move that returns the average point of each group. Print the new centres, with each value rounded to one place. Exercise 3, Repeat until stable: Start from three centres that are all close together. Repeat assign and move until the groups stop changing. Print the number of rounds, the final groups, and the final centres. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:37–4:58

Great work. In this lecture you learned to explain how K-Means finds groups without labels, assign points to the nearest centre and move centres and repeat until nothing changes. Next up: RNN Text Classifier. See you there.
