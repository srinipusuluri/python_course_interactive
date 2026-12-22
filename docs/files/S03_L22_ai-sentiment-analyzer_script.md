# Lecture 22: AI Sentiment Analyzer

**Section 3: AI Projects**  ·  Video length 5:17  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:25

Welcome to lecture 22: AI Sentiment Analyzer. Sentiment analysis is one of the most common AI tasks, from product reviews to support tickets. In this project we train a tiny model that reads a sentence and tells us how it feels, with a confidence score.

## Slide 2 · What you'll learn · 0:25–0:43

By the end of this lecture you'll be able to: turn sentences into numbers with TF-IDF, train a logistic regression text classifier and read a label and confidence from predict proba.

## Slide 3 · The big idea · 0:43–1:27

Here's the idea. We want to read a sentence, decide if it is positive, negative or neutral, and say how confident we are. This version trains a small scikit-learn model on nine example sentences. The key points: TF-IDF turns each sentence into numbers and gives more weight to words that stand out. Make pipeline joins the vectorizer and the model into one object. Predict proba gives a probability for every label. And the label with the highest probability is our answer, while that probability is the confidence.

## Slide 4 · Code walkthrough (1/2) · 1:27–1:59

Let's look at the code. We import three tools from scikit-learn: the TF-IDF vectorizer that turns text into numbers, logistic regression, which is the model that learns, and make pipeline, which chains them together. Then we write nine training sentences: three positive, three negative and three neutral. The labels list holds the right answer for each sentence, in the same order.

## Slide 5 · Code walkthrough (2/2) · 1:59–2:33

Next, we build the model with make pipeline: first the vectorizer, then logistic regression. Calling fit trains it on our sentences and labels. Then we loop over three new sentences. Predict proba returns a probability for each label, argmax finds the position of the highest one, and we print the sentence, the winning label from model dot classes, and its probability as a percentage.

## Slide 6 · Run it: the output · 2:33–2:57

Now let's run it. Here's what Python prints. Each sentence gets the right label: positive, negative and neutral. But notice the confidence is under fifty percent. With only nine training sentences, the model is not very sure. More data would raise those numbers.

## Slide 7 · Tips and good habits · 2:57–3:25

A few project facts. This is a beginner AI project. You install scikit-learn with pip, and you need no API key and no internet. And a good habit: for real text, a pre-trained transformers pipeline is far more accurate. A tiny dataset is great for learning, but real projects need many labeled examples.

## Slide 8 · Remember this · 3:25–3:46

If you remember one thing from this lecture, make it this. A text classifier turns words into numbers, learns from labeled examples, and gives you a label plus a probability that you can show as its confidence.

## Slide 9 · Lab time · 3:46–4:55

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Score with word lists: Write a function called score that adds one for each positive word and subtracts one for each negative word. Print the score of each sample sentence. Exercise 2, Learn words from examples: Use a Counter to count the words of each label in the training examples. Then write a function called predict that returns the label whose words overlap the sentence the most. Predict each sample sentence. Exercise 3, Add a confidence score: Write a function called predict with confidence. It returns the best label, and that label's score divided by the total of all scores. Print each sentence with its label and its confidence as a whole percent. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:55–5:17

Great work. In this lecture you learned to turn sentences into numbers with TF-IDF, train a logistic regression text classifier and read a label and confidence from predict proba. Next up: Image Classification with a Pre-Trained Model. See you there.
