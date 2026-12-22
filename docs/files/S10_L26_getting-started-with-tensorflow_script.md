# Lecture 26: Getting Started with TensorFlow

**Section 10: Python Libraries**  ·  Video length 4:08  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 26: Getting Started with TensorFlow. TensorFlow powers many real neural networks. Before building models, you need to be comfortable with tensors, gradients and the Keras building blocks.

## Slide 2 · What you'll learn · 0:19–0:39

By the end of this lecture you'll be able to: create and reshape tensors with tf.constant() and tf.reshape(), compute gradients automatically with tf.GradientTape() and build and compile a small model with tf.keras.Sequential().

## Slide 3 · The big idea · 0:39–1:08

TensorFlow is a machine-learning framework used to build and train models, including neural networks. This example shows ten commonly used APIs and runs in Google Colab. Here are the key points. A tensor is a multi-dimensional array. tf.Variable holds values that change. GradientTape records maths for gradients. Keras stacks layers into a model.

## Slide 4 · Code walkthrough · 1:08–1:49

Let's look at the code. We make a constant two by two tensor a, and a Variable w set to two. We print a tensor of zeros, then a reshaped into four values. matmul multiplies a by itself, and reduce mean averages it. Inside a gradient tape we compute w times w, and the tape gives its gradient. Finally, Sequential stacks a Dense layer, compile sets the optimizer and loss, and fit trains quietly for two epochs.

## Slide 5 · Run it: the output · 1:49–2:12

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The gradient of w times w at w = 2 prints as 4.0. The mean of 1, 2, 3 and 4 prints as 2.5.

## Slide 6 · Tips and good habits · 2:12–2:33

A quick tip: Install instructions depend on your operating system and hardware. Use the official TensorFlow installation guide for the right setup. And a good habit to build: TensorFlow starter APIs: tf.constant(), tf.keras.Sequential(), model.fit().

## Slide 7 · Remember this · 2:33–2:47

If you remember one thing from this lecture, make it this. TensorFlow provides tools for tensor computation and model training.

## Slide 8 · Lab time · 2:47–3:45

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Tensor basics: Make t = tf.constant([[1, 2], [3, 4]]). Print its shape, its dtype, and t times 10 as a NumPy array. Exercise 2, Reshape and reduce: Reshape tf.range(6) into 2 rows and 3 columns. Print it, the column sums with reduce_sum axis 0, and the overall mean as a float with 2 decimals. Exercise 3, Gradient and layer: For x = tf.Variable(3.0), use GradientTape on x squared plus 2x and print the gradient with 2 decimals. Then print the output shape of Dense(4) on tf.ones([2, 3]). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:45–4:08

Great work. In this lecture you learned to create and reshape tensors with tf.constant() and tf.reshape(), compute gradients automatically with tf.GradientTape() and build and compile a small model with tf.keras.Sequential(). Next up: Getting Started with PyTorch. See you there.
