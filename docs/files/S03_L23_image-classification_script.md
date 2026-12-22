# Lecture 23: Image Classification with a Pre-Trained Model

**Section 3: AI Projects**  ·  Video length 5:00  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 23: Image Classification with a Pre-Trained Model. Recognizing what is in a picture used to need a research team. Today, a pre-trained model lets us do it in about ten lines of Python.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: load a pre-trained image classifier with pipeline, open a photo with Pillow and classify it and read the top three labels and their scores.

## Slide 3 · The big idea · 0:41–1:25

Here's the idea. We give the program a photo, and a pre-trained vision model tells us what is in it. Someone else already trained the model on millions of labeled pictures, so we can use it straight away. The key points: a pre-trained model already knows about a thousand categories. The pipeline function downloads the model once and hides the details. Pillow's Image dot open loads the photo we want to classify. And top k of three returns the three most likely labels, each with a score.

## Slide 4 · Code walkthrough · 1:25–2:03

Let's look at the code. The first comment shows what to install: transformers, pillow and torch. We import pipeline from transformers and Image from Pillow. Calling pipeline with image classification creates a ready classifier, and downloads a default model the first time. Image dot open loads cat dot jpg, so use any photo you have. Finally, we loop over the top three results and print each label with its score as a percentage.

## Slide 5 · Run it: the output · 2:03–2:29

Now let's run it. This is example output, because it depends on your photo and needs the model download. For a cat picture, the model says Egyptian cat at about sixty two percent, then tabby cat and tiger cat. Notice the results are sorted, best guess first.

## Slide 6 · Tips and good habits · 2:29–3:02

A few project facts. This is a beginner AI project. You install transformers, pillow and torch with pip, and the first run needs internet to download the model. A good habit: allow a few minutes for that first download, because after that it's cached. And look at the top few labels, not just the first, since similar classes often share the score.

## Slide 7 · Remember this · 3:02–3:24

If you remember one thing from this lecture, make it this. A pre-trained model lets you classify images in just a few lines. Load it with pipeline, open the image, and read the top labels with their scores.

## Slide 8 · Lab time · 3:24–4:38

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Top three guesses: The scores dictionary holds a model's score for five labels. Sort them from highest to lowest, and print the top three, each with its score as a percent with one decimal place. Exercise 2, Softmax by hand: Models output raw numbers called logits. Write a function called softmax that, for each label, divides e to the power of its logit by the sum over all labels. Print each probability rounded to three places, then the total. Exercise 3, Match a tiny image: Each image is a three by three grid, stored as nine pixels that are zero or one. Write a function called classify that returns the template name with the fewest pixels different from the image. Classify both test images. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:38–5:00

Great work. In this lecture you learned to load a pre-trained image classifier with pipeline, open a photo with Pillow and classify it and read the top three labels and their scores. Next up: Handwritten Digit Recognition. See you there.
