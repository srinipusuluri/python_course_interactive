# Lecture 11: Email Spam Classifier

**Section 1: Python Projects**  ·  Video length 5:33  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 11: Email Spam Classifier. Your inbox filters spam every day without you noticing. In this project we build a small spam filter that learns from labeled examples, using the same idea many real filters started with.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: turn messages into word counts with CountVectorizer, train a Naive Bayes classifier on labeled examples and chain both steps into one pipeline and predict.

## Slide 3 · The big idea · 0:42–1:27

Here's the idea. We classify messages as spam or legitimate, using a Naive Bayes model that learns from labeled examples. The model learns how often each word appears in spam and in normal messages, then scores a new message by its words. The key points: each training message has a label, spam or ham, where ham means not spam. The count vectorizer turns text into word counts. The multinomial Naive Bayes model learns which words point to spam. And make pipeline chains counting and classifying into one model.

## Slide 4 · Code walkthrough (1/2) · 1:27–2:03

Let's look at the code. From scikit learn we import three tools: the count vectorizer to count words, the multinomial Naive Bayes classifier, and make pipeline to chain steps. Then come twelve training messages. The first six are spam, full of words like free, win and now. The last six are normal messages about meetings and reports. The labels list gives one answer per message: six spam, then six ham.

## Slide 5 · Code walkthrough (2/2) · 2:03–2:35

Now we build the model. Make pipeline chains two steps: first count the words, then classify. Fit trains both steps on our messages and labels in one call. To test it, we loop over two new messages. Predict returns a list, so we take its first item. If it says spam we print Spam, otherwise Not Spam, next to the message.

## Slide 6 · Run it: the output · 2:35–2:59

Now let's run it. Here's what Python prints. The first message is flagged as spam, because words like win, free and cash appeared in our spam examples. The second one, about lunch tomorrow, looks like our normal messages, so it's marked not spam.

## Slide 7 · Tips and good habits · 2:59–3:33

A few project facts. This is a beginner plus project that uses scikit learn, which you install with pip. It labels each message as spam or not spam, with no internet needed. And a good habit: twelve messages are only a demo. A bigger, real dataset, like the SMS spam collection, makes the model far more accurate. Always test on messages it didn't train on.

## Slide 8 · Remember this · 3:33–3:54

If you remember one thing from this lecture, make it this. Naive Bayes counts how often each word appears in each class, then picks the class whose words best match a new message. Count, then classify.

## Slide 9 · Lab time · 3:54–5:11

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count the words: Lowercase every spam message, split it into words, and count them with a Counter from the collections module. Print the three most common words with their counts. Exercise 2, Word chance per class: Count the ham words too. Write a function called word prob that adds one to the word's count and divides by the total words plus the vocabulary size, using all words from both classes. Print it for the word free, in spam and in ham, rounded to three places. Exercise 3, Classify new messages: Write a function called classify that adds up the log of each word's chance, once for spam and once for ham. It returns Spam if the spam score is higher, and Not Spam otherwise. Test it on two new messages. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:11–5:33

Great work. In this lecture you learned to turn messages into word counts with CountVectorizer, train a Naive Bayes classifier on labeled examples and chain both steps into one pipeline and predict. Next up: Linear Regression. See you there.
