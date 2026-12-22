# Lecture 21: CNN: Triangles vs Squares

**Section 2: Machine Learning Algorithms**  ·  Video length 7:08  ·  13 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 21: CNN: Triangles vs Squares. Convolutional neural networks are how computers learned to see. The same ideas power face unlock, medical scans and defect detection, and here we build one from scratch with pictures we draw ourselves.

## Slide 2 · What you'll learn · 0:22–0:45

By the end of this lecture you'll be able to: explain how filters find edges and corners in images, slide a small filter over a grid to make a feature map and shrink a feature map with ReLU and max pooling.

## Slide 3 · The big idea · 0:45–1:33

Here's the idea. A convolutional neural network, or CNN, learns visual patterns such as edges and corners. The program draws its own triangles and squares, then learns to tell them apart. A convolution slides small three by three filters across the image, and each one makes a map of where its pattern appears. The key points: a convolution slides small filters to find local patterns. ReLU keeps positive signals and drops negative ones. Max pooling keeps the strongest value in each two by two block. And dense layers turn the features into the final decision.

## Slide 4 · Code walkthrough (1/5) · 1:33–2:05

Let's look at the code. We import numpy to make the pictures, and TensorFlow with its layers to learn from them. Fixed seeds make the results repeatable, both for TensorFlow and for numpy's random generator. Then we start a function called make shape, which draws one black twenty eight by twenty eight image with a white square or a white triangle.

## Slide 5 · Code walkthrough (2/5) · 2:05–2:39

Inside the function we start with a black picture of zeros. We pick a random size, and a random top and left position so the shape fits. Then we paint the shape one row at a time. For a square, every row is the full width. For a triangle, the rows get wider going down, centered on the middle. Finally we return the image.

## Slide 6 · Code walkthrough (3/5) · 2:39–3:09

Next, make data creates many pictures together with their correct answers. It picks random labels, draws one shape for each, and adds a color channel at the end. We make two thousand pictures to learn from, and four hundred separate ones to test with. Then we choose five training passes, and how many test pictures to check.

## Slide 7 · Code walkthrough (4/5) · 3:09–3:43

Now we build the network layer by layer. The first convolution has sixteen filters that find edges and corners. Max pooling shrinks the image and keeps the key features. A second convolution with thirty two filters combines edges into shapes, followed by another pooling. Flatten turns the maps into one long list, and two dense layers make the decision. Then we compile the model.

## Slide 8 · Code walkthrough (5/5) · 3:43–4:10

Finally we train for five passes, updating the weights after every thirty two pictures. We print the test accuracy on pictures the network has never seen. Then we predict the first five test pictures, turn each score into square or triangle, and print the predictions next to the actual answers.

## Slide 9 · Run it: the output · 4:10–4:36

Now let's run it. Here's an example of what Python prints, from Google Colab with TensorFlow installed. You'll also see a line for each training pass. The test accuracy is one point zero, on pictures it has never seen, and the five predictions match the actual shapes exactly.

## Slide 10 · Tips and good habits · 4:36–5:04

When should you use a CNN? For images: classification, defect detection, medical scans and handwriting. It finds a pattern wherever it appears. It needs TensorFlow, so Google Colab is the easy way to run it. Watch out, though. Real photos need much more data and computing power than our simple shapes.

## Slide 11 · Remember this · 5:04–5:25

If you remember one thing from this lecture, make it this. A CNN slides small filters over an image to find edges and corners, pools them into bigger shapes, and lets dense layers make the final decision.

## Slide 12 · Lab time · 5:25–6:42

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Draw the shapes: Write a function called draw that returns a five by five grid of zeros and ones: a full square for label zero, and a triangle that widens going down for label one. Print each grid, using a hash mark for one and a dot for zero. Exercise 2, Slide a filter: Slide the two by two edge filter over the four by four image. At each position, multiply the matching cells and add them up. Print the three by three feature map, one row per line. Exercise 3, ReLU and max pooling: Apply ReLU to the four by four map, so negative values become zero. Then max pool each two by two block, keeping only its biggest value, to make a two by two result. Print both maps. Pause the video, try all three, then check your answers against the solution file.

## Slide 13 · Recap · 6:42–7:08

Great work. In this lecture you learned to explain how filters find edges and corners in images, slide a small filter over a grid to make a feature map and shrink a feature map with ReLU and max pooling. Next up: AI Sentiment Analyzer. See you there.
