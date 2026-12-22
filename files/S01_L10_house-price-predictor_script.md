# Lecture 10: House Price Predictor

**Section 1: Python Projects**  ·  Video length 5:50  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 10: House Price Predictor. This is your first machine learning project. We show a model a few houses with their prices, and it learns to predict the price of a house it has never seen.

## Slide 2 · What you'll learn · 0:22–0:43

By the end of this lecture you'll be able to: prepare features X and a target y in a DataFrame, train a linear regression model with fit and predict a new price and read the R-squared score.

## Slide 3 · The big idea · 0:43–1:29

Here's the idea. We predict house prices from a small sample dataset, using linear regression. The model looks at houses we already know about, with their size, bedrooms and price, and learns a straight line rule that links them. The key points: X holds the inputs, called features, and y holds the value we want to predict, called the target. Fit is the training step that learns the line. Predict estimates the price of a new house. And an R squared score close to one means the line fits our examples well.

## Slide 4 · Code walkthrough (1/2) · 1:29–2:05

Let's look at the code. We import pandas to hold the data, and the linear regression model from scikit learn. Our table has six example houses, each with its size in square feet, the number of bedrooms and the price it sold for. X takes the size and bedroom columns as inputs, and y takes the price column as the target. Then fit trains the model on these examples.

## Slide 5 · Code walkthrough (2/2) · 2:05–2:39

Now we use the trained model. We describe a new house with sixteen hundred square feet and three bedrooms, in a small table with the same columns. Predict returns an array, so we take its first value and print it as dollars with commas and no cents. Finally the score method gives R squared on the training data, which we round to four places.

## Slide 6 · Run it: the output · 2:39–3:07

Now let's run it. Here's what Python prints. The model predicts about three hundred fifteen thousand dollars for our new house, which sits between the prices of similar houses. The R squared is almost one, but that's measured on the training data, so it looks better than it would on new houses.

## Slide 7 · Tips and good habits · 3:07–3:44

A few project facts. This is a beginner plus project that uses pandas and scikit learn, which you install with pip. It prints a predicted price and a score, with no internet needed. And a good habit: six houses are only a demo. Real projects use much more data, and test the model on separate data it has never seen, because a model always looks good on the data it learned from.

## Slide 8 · Remember this · 3:44–4:09

If you remember one thing from this lecture, make it this. Linear regression learns a straight line rule from examples. You fit it on the features and the target, then predict. And judge it on test data, not only on the data it trained on.

## Slide 9 · Lab time · 4:09–5:26

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Averages first: Compute the average square feet and the average price by hand, using sum and len. Print both, rounded to one place. Exercise 2, Fit the line by hand: Use just one feature, the square feet. The slope is the sum of each x difference from the mean times each y difference, divided by the sum of the squared x differences. The intercept is the mean price minus the slope times the mean size. Print both, rounded to two places. Exercise 3, Predict and score: Predict the price of a sixteen hundred square foot house, using the slope and the intercept, and print it as a whole number. Then compute R squared, one minus the leftover error divided by the total spread, and print it rounded to four places. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:26–5:50

Great work. In this lecture you learned to prepare features X and a target y in a DataFrame, train a linear regression model with fit and predict a new price and read the R-squared score. Next up: Email Spam Classifier. See you there.
