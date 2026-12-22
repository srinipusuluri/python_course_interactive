# Lecture 12: Linear Regression

**Section 2: Machine Learning Algorithms**  ·  Video length 5:32  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 12: Linear Regression. Linear regression is the first model most data scientists learn, and it is still used every day. Once you can fit a straight line and read its slope, many other models become easier to understand.

## Slide 2 · What you'll learn · 0:23–0:43

By the end of this lecture you'll be able to: explain how a straight line predicts a number, read the slope and intercept of a fitted line and compute a least squares line by hand.

## Slide 3 · The big idea · 0:43–1:36

Here's the idea. Linear regression predicts a number by fitting the best straight line through the data. Here it predicts a home price from the size of the house. For every home, we measure the error, the real price minus the price on the line. We square each error, and choose the slope and intercept that make the total smallest. The key points: the line is the intercept plus the slope times the size. Least squares picks the line with the smallest squared error. The slope is the change in price per extra square foot. And R squared shows how much of the pattern the line explains.

## Slide 4 · Code walkthrough (1/2) · 1:36–2:06

Let's look at the code. We import numpy and the LinearRegression model from scikit-learn. The sizes are a column of six homes that already sold, one row per home, and the prices are in thousands of dollars. We create the model, and then fit learns the slope and the starting point of the best straight line.

## Slide 5 · Code walkthrough (2/2) · 2:06–2:38

Next we print what the model learned. The coefficient is the slope, times one thousand to turn thousands into dollars. The intercept is where the line starts, at zero square feet. Then we set a house size of sixteen hundred, ask the model to predict its price, and print it. Finally the score method gives R squared, rounded to three places.

## Slide 6 · Run it: the output · 2:38–3:06

Now let's run it. Here's what Python prints. Each extra square foot adds about one hundred eighty nine dollars, and a sixteen hundred square foot home is predicted at about three hundred twenty thousand dollars. An R squared of zero point nine six three means the line fits these homes well.

## Slide 7 · Tips and good habits · 3:06–3:34

When should you use it? Whenever you need to predict a number, like a price or a temperature. It's fast, simple and easy to explain. But watch out. It assumes a straight line, and one extreme point can pull the line a long way. Predictions far outside your data are less reliable.

## Slide 8 · Remember this · 3:34–3:56

If you remember one thing from this lecture, make it this. Linear regression fits the straight line with the smallest squared error. And the slope tells you how much the prediction changes for each extra unit of input.

## Slide 9 · Lab time · 3:56–5:10

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Predict from a line: A line has an intercept of seventeen point eight and a slope of zero point one eight nine, with prices in thousands. Write a function called predict, and print the rounded price for one thousand, sixteen hundred and two thousand square feet. Exercise 2, Measure the errors: Using the same line and the six homes given, print each error, the real price minus the predicted price. Then print the sum of the squared errors. Exercise 3, Least squares by hand: Compute the best slope by hand, using the least squares formula with the mean size and the mean price. Then compute the intercept as the mean price minus the slope times the mean size. Print both, rounded to three places. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:10–5:32

Great work. In this lecture you learned to explain how a straight line predicts a number, read the slope and intercept of a fitted line and compute a least squares line by hand. Next up: Logistic Regression. See you there.
