# Lecture 27: Getting Started with PyTorch

**Section 10: Python Libraries**  ·  Video length 4:02  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 27: Getting Started with PyTorch. PyTorch is a favourite of AI researchers and engineers. Its tensors feel like NumPy arrays, but they can also track gradients for training neural networks.

## Slide 2 · What you'll learn · 0:20–0:42

By the end of this lecture you'll be able to: create and reshape tensors with torch.tensor() and arange(), combine tensors with the @ operator, mean() and torch.cat() and run one training step with nn.Linear, backward() and SGD.

## Slide 3 · The big idea · 0:42–1:08

PyTorch is a machine-learning framework with tensor operations and automatic differentiation. This example shows ten commonly used APIs and runs in Google Colab. Here are the key points. torch.tensor() makes a tensor. x @ x multiplies matrices. backward() computes the gradients. optimizer.step() updates the weights.

## Slide 4 · Code walkthrough · 1:08–1:48

Let's look at the code. We make a two by two tensor x. zeros gives a tensor of zeros, and arange with reshape builds two rows of three. The at sign multiplies x by itself as matrices, and mean averages it. cat stacks x on top of itself. Then nn dot Linear makes a small layer, and SGD is the optimizer. We compute a loss, call backward to get gradients, and step updates the weights once.

## Slide 5 · Run it: the output · 1:48–2:06

Now let's run it. Here's what Python prints. Take a look at the output, and notice: x.mean() prints tensor(2.5000) with four decimals. torch.cat([x, x]) has shape torch.Size([4, 2]).

## Slide 6 · Tips and good habits · 2:06–2:25

A quick tip: Install the correct PyTorch build for your CPU or GPU using the official selector. And a good habit to build: PyTorch starter APIs: torch.tensor(), nn.Module / nn.Linear(), loss.backward().

## Slide 7 · Remember this · 2:25–2:39

If you remember one thing from this lecture, make it this. PyTorch supports flexible model development and gradient-based learning.

## Slide 8 · Lab time · 2:39–3:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Tensor basics: Make x = torch.tensor([[1, 2], [3, 4]]). Print its shape, its dtype, and x times 10. Exercise 2, Reshape and join: Reshape torch.arange(6) into 2 rows and 3 columns. Print it, the column sums with dim=0, the shape after cat with itself, and the mean with 2 decimals. Exercise 3, Gradient and layer: For x = 3.0 with requires_grad, compute x squared plus 2x, call backward and print the gradient with 2 decimals. Then print the output shape of nn.Linear(3, 4) on torch.ones(2, 3). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:37–4:02

Great work. In this lecture you learned to create and reshape tensors with torch.tensor() and arange(), combine tensors with the @ operator, mean() and torch.cat() and run one training step with nn.Linear, backward() and SGD. Next up: Project: Password Generator. See you there.
