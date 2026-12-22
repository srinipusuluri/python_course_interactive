# Lecture 24: Handwritten Digit Recognition

**Section 3: AI Projects**  ·  Video length 5:59  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 24: Handwritten Digit Recognition. Reading handwritten numbers is the hello world of deep learning. In this project we train a real neural network that reaches about ninety seven percent accuracy in around a minute.

## Slide 2 · What you'll learn · 0:21–0:40

By the end of this lecture you'll be able to: load and scale the MNIST digit images, build a small neural network with Keras layers and measure test accuracy and recognize one digit.

## Slide 3 · The big idea · 0:40–1:23

Here's the idea. We train a small neural network to recognize handwritten numbers from zero to nine. It learns from MNIST, a famous dataset of seventy thousand tiny pictures of digits. The key points: each MNIST picture is twenty eight by twenty eight pixels. Dividing by two hundred fifty five scales every pixel to between zero and one. Flatten, dense and dropout layers learn the patterns. And the last layer uses softmax to give ten probabilities, one per digit, so argmax picks the winner.

## Slide 4 · Code walkthrough (1/3) · 1:23–1:58

Let's look at the code. The comment shows what to install: tensorflow and numpy. We import numpy for arrays and TensorFlow for the neural network. Then we load MNIST, which comes already split into training pictures and test pictures, each with its correct label. Finally, we divide every pixel by two hundred fifty five, so the values go from zero to one, which helps the network learn.

## Slide 5 · Code walkthrough (2/3) · 1:58–2:38

Next, the model. A sequential model is a stack of layers. Input says each picture is twenty eight by twenty eight. Flatten turns it into one long row of pixels. A dense layer of one hundred twenty eight neurons learns patterns, dropout helps it not memorize, and the last dense layer has ten outputs, one per digit. We compile with the adam optimizer, train for three epochs, then evaluate on the test pictures and print the accuracy.

## Slide 6 · Code walkthrough (3/3) · 2:38–3:05

Finally, we test one picture. Predict returns ten probabilities for the first test image. Numpy argmax finds the position of the highest one, and that position is the digit. We print the recognized digit next to the actual label, so we can see whether the network got it right.

## Slide 7 · Run it: the output · 3:05–3:31

Now let's run it. This is example output, because training is random and the first run downloads MNIST. Notice the test accuracy is around ninety seven percent after only three epochs. And the network recognizes the first test picture as a seven, which matches the actual label.

## Slide 8 · Tips and good habits · 3:31–4:02

A few project facts. This is a beginner AI project. You install tensorflow and numpy with pip, and the first run needs internet to download MNIST. A good habit: training takes about a minute on a laptop, or you can use a free Google Colab notebook. And always measure accuracy on test data the model has never seen.

## Slide 9 · Remember this · 4:02–4:24

If you remember one thing from this lecture, make it this. A neural network learns from scaled pixels, outputs one probability per digit, and argmax picks the answer. And always check accuracy on test data it has never seen.

## Slide 10 · Lab time · 4:24–5:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Flatten and scale pixels: The image is a three by three grid of pixel values from zero to two hundred fifty five. Flatten it into one list of nine values, divide each by two hundred fifty five, and round to two places. Print the list and its length. Exercise 2, Pick the digit with argmax: The probs list holds a model's ten probabilities, one for each digit from zero to nine. Write a function called argmax that returns the position of the largest value, without numpy. Print the recognized digit and its probability. Exercise 3, Measure accuracy: Compare the predictions with the actual labels. Print the accuracy as a percent with two decimals, then the positions where the model was wrong. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 5:37–5:59

Great work. In this lecture you learned to load and scale the MNIST digit images, build a small neural network with Keras layers and measure test accuracy and recognize one digit. Next up: Resume Analyzer. See you there.
