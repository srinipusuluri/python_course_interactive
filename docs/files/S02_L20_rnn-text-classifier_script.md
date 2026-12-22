# Lecture 20: RNN Text Classifier

**Section 2: Machine Learning Algorithms**  ·  Video length 6:35  ·  12 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 20: RNN Text Classifier. Word order matters: good, not bad means something very different from bad, not good. Recurrent neural networks were the first models to read text in order, and they lead straight to LSTMs and Transformers.

## Slide 2 · What you'll learn · 0:23–0:45

By the end of this lecture you'll be able to: explain how an RNN reads words one at a time, turn sentences into padded lists of word numbers and update a memory step by step to see why order matters.

## Slide 3 · The big idea · 0:45–1:35

Here's the idea. A recurrent neural network, or RNN, reads a sentence word by word and keeps a memory of what came before. Here it labels sentences positive or negative. Each word gets a number, and every sentence is padded to six positions. The RNN mixes each new word with its memory to make a new memory. The key points: each word becomes a number, then a vector of sixteen values. The RNN mixes each new word with its memory. The final memory summarizes the whole sentence. And a sigmoid neuron turns it into a score from zero to one.

## Slide 4 · Code walkthrough (1/4) · 1:35–2:03

Let's look at the code. We import numpy for the data, TensorFlow for the neural network, and the layers module. Setting a random seed makes the results repeatable. Then we write twelve short sentences, six positive ones followed by six negative ones, and the labels: one for positive and zero for negative.

## Slide 5 · Code walkthrough (2/4) · 2:03–2:30

Step one turns words into numbers. The text vectorization layer gives every word a number, and pads each sentence with zeros to six words. Adapt learns the vocabulary from our sentences. Then we run all the sentences through it, so X has one row per sentence and six columns.

## Slide 6 · Code walkthrough (3/4) · 2:30–3:03

Step two builds the network. The input is a sentence of six word numbers. The embedding layer turns each word number into a vector of sixteen values. The simple RNN layer is the memory, reading word by word. The dense layer with a sigmoid gives one number between zero and one. Then we compile it with the Adam optimizer and binary cross entropy.

## Slide 7 · Code walkthrough (4/4) · 3:03–3:32

Step three trains the network: it studies the data sixty times. Then we print the training accuracy. Step four tries two new sentences. We turn them into word numbers the same way, and predict a score for each. A score above one half means positive, otherwise negative, and we print each sentence with its label.

## Slide 8 · Run it: the output · 3:32–3:59

Now let's run it. Here's an example of what Python prints, from Google Colab with TensorFlow installed. The training accuracy is one, but that only means it learned our twelve sentences. Then the new sentences are labeled: i love this story is positive, and this movie is boring is negative.

## Slide 9 · Tips and good habits · 3:59–4:27

When should you use an RNN? For sequences, like text, sensor readings or time series, because it takes order into account. It needs TensorFlow, so Google Colab is the easy way to run it. Watch out, though. A simple RNN forgets long-range context, and real text models need thousands of examples.

## Slide 10 · Remember this · 4:27–4:49

If you remember one thing from this lecture, make it this. An RNN reads a sequence one step at a time and carries a memory forward, so word order changes the result. The final memory summarizes the whole sentence.

## Slide 11 · Lab time · 4:49–6:09

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Words to padded numbers: Build a vocabulary from the sorted unique words, numbered from one. Write a function called encode that returns the word numbers, padded with zeros to a length of six. Print both sentences encoded. Exercise 2, One memory step at a time: Each word has a value: good is one, bad is minus one, and other words are zero. Start with a memory of zero, and for each word update the memory with the tanh of half the memory plus the word value. Print each step. Exercise 3, Order changes the answer: Write a function called read that runs the same memory update over all the words, and returns the final memory. Set boring to minus one. Compare good but boring with boring but good, and print the memory and the label for each. Pause the video, try all three, then check your answers against the solution file.

## Slide 12 · Recap · 6:09–6:35

Great work. In this lecture you learned to explain how an RNN reads words one at a time, turn sentences into padded lists of word numbers and update a memory step by step to see why order matters. Next up: CNN: Triangles vs Squares. See you there.
