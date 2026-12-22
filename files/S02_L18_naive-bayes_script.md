# Lecture 18: Naive Bayes

**Section 2: Machine Learning Algorithms**  ·  Video length 5:16  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 18: Naive Bayes. Naive Bayes is the classic spam filter. It trains in a blink, works with very little data, and shows how far simple word counts and probabilities can take you with text.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: explain how word counts become class probabilities, use smoothing so an unseen word does not give zero and classify a sentence by comparing log probabilities.

## Slide 3 · The big idea · 0:41–1:32

Here's the idea. Naive Bayes uses the probabilities of words in each class to classify text. It is fast and works well with little data. It counts which words show up in positive and in negative reviews. For a new review, it starts with how common each class is, then multiplies in the probability of every word. The class with the larger result wins. The key points: each review becomes word counts. It learns how common each word is in each class. Smoothing adds one so an unseen word never gives zero. And naive means every word is treated as independent.

## Slide 4 · Code walkthrough (1/2) · 1:32–2:03

Let's look at the code. We import the count vectorizer, which counts words, and the multinomial Naive Bayes model, which learns from the counts. We have six short reviews: three positive ones followed by three negative ones, and a matching list of labels. Fit transform learns the vocabulary and turns every review into a row of word counts.

## Slide 5 · Code walkthrough (2/2) · 2:03–2:34

Next we create the model and fit it on the counts and the labels, so it learns which words are typical of each label. Then we write two new reviews. We count their words with transform, not fit, so they use the same vocabulary. Predict gives a label for each, and the loop prints each review with its label.

## Slide 6 · Run it: the output · 2:34–2:56

Now let's run it. Here's what Python prints. The first review uses words like great and loved, which appeared in positive reviews, so it is labeled positive. The second uses boring and terrible, so it is labeled negative.

## Slide 7 · Tips and good habits · 2:56–3:20

When should you use Naive Bayes? For spam filtering, sentiment and topic tagging. It's very fast and works with little data. Watch out, though. It treats every word as independent and ignores word order. So a phrase like not good is hard for it.

## Slide 8 · Remember this · 3:20–3:42

If you remember one thing from this lecture, make it this. Naive Bayes counts how often each word appears in each class. Then it picks the class most likely to have produced the new text, treating every word as independent.

## Slide 9 · Lab time · 3:42–4:54

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count words per class: Build a Counter of all the words in the positive reviews, and another for the negative reviews. Print the two most common words of each class. Exercise 2, Smoothed probability: Write a function called word prob: the word count plus one, divided by the total words in the class plus the vocabulary size. Print the probability of great and of hated in each class, rounded to three places. Exercise 3, Classify a review: Write a function called classify. For each class, start with the log of one half for the prior, then add the log of the word probability for every word. Return the class with the larger score, and test it on two reviews. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:54–5:16

Great work. In this lecture you learned to explain how word counts become class probabilities, use smoothing so an unseen word does not give zero and classify a sentence by comparing log probabilities. Next up: K-Means Clustering. See you there.
