# Lecture 17: Support Vector Machine (SVM)

**Section 2: Machine Learning Algorithms**  ·  Video length 5:14  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:24

Welcome to lecture 17: Support Vector Machine (SVM). Support vector machines were the go-to model for medical and text data for years, and they are still strong on medium-sized datasets. The idea of the widest street between classes is worth knowing for any interview.

## Slide 2 · What you'll learn · 0:24–0:44

By the end of this lecture you'll be able to: explain the widest-gap boundary an SVM looks for, standardize features before training a model and find the margin and the support vectors of a line.

## Slide 3 · The big idea · 0:44–1:29

Here's the idea. An SVM finds the boundary that separates the classes with the widest possible gap. Think of it as the widest empty street between two groups. Only the points nearest to that street, the support vectors, decide where it goes. Kernels let the boundary curve. The key points: the SVM picks the boundary with the widest gap. Only the nearest points, the support vectors, set the line. The C setting trades a wider gap against fewer training mistakes. And the RBF kernel lets the boundary curve.

## Slide 4 · Code walkthrough (1/2) · 1:29–1:59

Let's look at the code. We import the breast cancer dataset, train test split, make pipeline, the standard scaler and the SVC model. The dataset holds tumor measurements with two classes, malignant and benign. We keep twenty percent of the rows aside for testing, and stratify keeps the same mix of both classes in each part.

## Slide 5 · Code walkthrough (2/2) · 1:59–2:30

Next we choose C equal to one, and how many predictions to show. The pipeline scales the columns first, then runs an SVM with the RBF kernel. The scaler learns only from the training rows, which avoids leakage. We fit the model, print the test accuracy, and turn the first five zero or one answers back into readable names.

## Slide 6 · Run it: the output · 2:30–2:52

Now let's run it. Here's what Python prints. The SVM classifies about ninety eight percent of the test tumors correctly. Then we see the first five predictions as readable names, malignant or benign, instead of zeros and ones.

## Slide 7 · Tips and good habits · 2:52–3:17

When should you use an SVM? For medium-sized datasets with many measurements, like medical or text data. It's accurate when the classes have clear margins. Watch out, though. Always standardize your features first. It also slows down on very large data, and it's harder to interpret.

## Slide 8 · Remember this · 3:17–3:38

If you remember one thing from this lecture, make it this. An SVM draws the boundary with the widest possible gap between the classes. And only the nearest points, the support vectors, decide where it goes.

## Slide 9 · Lab time · 3:38–4:52

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Standardize a column: Standardize the sizes: subtract the mean and divide by the standard deviation from the statistics module. Print the mean, the standard deviation, and the list of scaled values, rounded to two places. Exercise 2, Which side of the line: A linear SVM scores a point with two weights of one and a bias of minus six. Write a function called side: a positive score means benign, otherwise malignant. Test it on the four points given. Exercise 3, Find the support vectors: The distance from a point to the line is the absolute score divided by the length of the weights. Print each point's distance, then the smallest one, which is the margin, and the points at that distance, the support vectors. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:52–5:14

Great work. In this lecture you learned to explain the widest-gap boundary an SVM looks for, standardize features before training a model and find the margin and the support vectors of a line. Next up: Naive Bayes. See you there.
