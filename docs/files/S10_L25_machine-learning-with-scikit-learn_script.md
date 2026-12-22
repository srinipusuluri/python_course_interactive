# Lecture 25: Machine Learning with Scikit-learn

**Section 10: Python Libraries**  ·  Video length 4:05  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 25: Machine Learning with Scikit-learn. Scikit-learn makes classic machine learning feel familiar. Almost every model follows the same simple pattern: fit on data, then predict.

## Slide 2 · What you'll learn · 0:18–0:40

By the end of this lecture you'll be able to: split data into training and test sets with train_test_split(), scale features and chain steps with make_pipeline() and Train, predict and score a model with fit() and predict().

## Slide 3 · The big idea · 0:40–1:07

Scikit-learn provides classical machine-learning tools for preprocessing, model training, evaluation and prediction. This example shows ten commonly used tools. Here are the key points. Every model has fit() and predict(). Test on data the model never saw. random_state makes splits repeatable. Pipelines chain scaling and a model.

## Slide 4 · Code walkthrough · 1:07–1:45

Let's look at the code. load iris gives us flower measurements X and labels y. train test split keeps twenty percent aside for testing. StandardScaler puts features on the same scale. make pipeline chains a scaler with logistic regression, and fit trains it. predict labels the test flowers, and we print the accuracy and a confusion matrix. Last, cross val score tests the model five different ways and averages the result.

## Slide 5 · Run it: the output · 1:45–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Test accuracy is 0.933 with two flowers mixed up. Cross-validation averages a little higher, at 0.96.

## Slide 6 · Tips and good habits · 2:05–2:25

A quick tip: Install with python -m pip install scikit-learn. This lesson demonstrates the fit/predict idea with a tiny rule-based example. And a good habit to build: Scikit-learn starter methods: model.fit(), model.predict(), model.score().

## Slide 7 · Remember this · 2:25–2:40

If you remember one thing from this lecture, make it this. Scikit-learn helps build classical ML workflows with a consistent API.

## Slide 8 · Lab time · 2:40–3:40

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Fit a line: Fit LinearRegression on X = [[1], [2], [3], [4]] and y = [2, 4, 6, 8]. Print the prediction for 5 and the slope, each with 2 decimals. Exercise 2, Split and scale: Split the iris data with test_size=0.2, random_state=42 and print both sizes. Then scale [[1], [2], [3]] and print it as a list rounded to 2 decimals. Exercise 3, Classify a flower: Train KNeighborsClassifier with 3 neighbours on the split. Print the test accuracy with 2 decimals, then the species name predicted for [5.1, 3.5, 1.4, 0.2]. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:40–4:05

Great work. In this lecture you learned to split data into training and test sets with train_test_split(), scale features and chain steps with make_pipeline() and Train, predict and score a model with fit() and predict(). Next up: Getting Started with TensorFlow. See you there.
