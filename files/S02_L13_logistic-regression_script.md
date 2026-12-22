# Lecture 13: Logistic Regression

**Section 2: Machine Learning Algorithms**  ·  Video length 5:24  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 13: Logistic Regression. Many real questions have a yes or no answer: spam or not, buy or not, approve or decline. Logistic regression is the classic way to answer them with a probability you can trust and explain.

## Slide 2 · What you'll learn · 0:23–0:45

By the end of this lecture you'll be able to: explain how a score becomes a probability, use the sigmoid function to squeeze values into 0 to 1 and turn a probability into a yes or no decision.

## Slide 3 · The big idea · 0:45–1:33

Here's the idea. Logistic regression predicts a yes or no answer. It turns the input into a probability between zero and one. Here it predicts whether a customer will buy ice cream from the temperature. First it computes a straight-line score from the temperature. Then the S-shaped sigmoid function squeezes that score into a probability. The key points: it predicts yes or no, not a number. The sigmoid turns any score into a value from zero to one. A probability of one half or more means yes. And despite its name, it is used for classification.

## Slide 4 · Code walkthrough (1/2) · 1:33–2:08

Let's look at the code. We import the LogisticRegression model. The temperature list holds twelve past days, one row each, and the bought list says whether the customer bought, with one for yes and zero for no. We create the model, and fit finds the S-shaped curve that best matches the data. Then we pick three days to try: fifty five, seventy six and ninety two degrees.

## Slide 5 · Code walkthrough (2/2) · 2:08–2:38

Now the loop. For each temperature, predict proba gives the probabilities of both classes, and we take the second one, the chance of buying. Predict gives the class itself, and we turn the one into buys and the zero into does not buy. Then we print the temperature, the answer and the chance as a percentage.

## Slide 6 · Run it: the output · 2:38–3:02

Now let's run it. Here's what Python prints. At fifty five degrees the chance of buying is tiny, so the answer is does not buy. At seventy six it is about sixty five percent, so buys, and at ninety two it is almost certain.

## Slide 7 · Tips and good habits · 3:02–3:30

When should you use it? For yes or no questions, like spam or not, or approve or decline. It's quick to train, it gives you probabilities, and the weights are easy to read. Watch out, though. It can only draw a straight boundary. And despite its name, it's a classification model.

## Slide 8 · Remember this · 3:30–3:51

If you remember one thing from this lecture, make it this. Logistic regression turns a straight-line score into a probability with the sigmoid curve. Then it answers yes when the probability is one half or more.

## Slide 9 · Lab time · 3:51–5:00

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Write the sigmoid: Write the sigmoid function: one divided by one plus e to the minus z. Print it for minus four, zero and four, rounded to three places. Exercise 2, From temperature to answer: Use an intercept of minus fifteen and a weight of zero point two. For fifty five, seventy six and ninety two degrees, compute the probability with the sigmoid, and print the temperature, the answer, and the chance as a percent. Exercise 3, Find the 50% point: Loop over temperatures from sixty to ninety. Print the first temperature where the chance of buying reaches one half. Then check it with the formula: minus the intercept divided by the weight. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:00–5:24

Great work. In this lecture you learned to explain how a score becomes a probability, use the sigmoid function to squeeze values into 0 to 1 and turn a probability into a yes or no decision. Next up: Decision Tree. See you there.
