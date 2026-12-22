# Lecture 64: Find the Most Common Words

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 4:24  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 64: Find the Most Common Words. Counting words is one of the most common real tasks in data and text work. With the right tool, the whole answer fits in three lines.

## Slide 2 · What you'll learn · 0:20–0:36

By the end of this lecture you'll be able to: normalize text before counting words, count items with collections.Counter and get the top results with most common(n).

## Slide 3 · The big idea · 0:36–1:19

Here's the interview question: how would you find the most frequent words in a text? The answer: normalize the text first, by making it lowercase and splitting it into words. Then count them with collections dot Counter and call most common with the number you want. Counter runs in linear time. The key points: lowercase and split the text first. Counter is a dictionary built for counting. Most common returns the top pairs, highest first. And a missing word counts as zero, without an error.

## Slide 4 · Code walkthrough · 1:19–1:53

Let's look at the code. We import Counter from the collections module. Our text is a short sentence about a cat, a hat and a bat. We make it lowercase and split it into words, then pass the words to Counter. We print the three most common words with their counts. Finally we look up the word the, and the word dog, which never appears.

## Slide 5 · Run it: the output · 1:53–2:15

Now let's run it. Here's what Python prints. The word the comes first with three, because we lowercased the capital The. Then and with two. On the last line, notice that dog prints zero instead of raising an error.

## Slide 6 · Tips and good habits · 2:15–2:45

A likely follow-up: real text needs more cleaning. Remove punctuation, so a word with a comma counts the same as the plain word. Then skip stop words, like the and and, that carry little meaning. To say it in one line: normalize the words, then Counter and most common give you the top words in linear time.

## Slide 7 · Remember this · 2:45–3:06

If you remember one thing from this lecture, make it this. Normalize the text first, by lowercasing it and splitting it into words. Then Counter and most common give you the top words with their counts.

## Slide 8 · Lab time · 3:06–4:04

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count letters: Predict, then print the two most common letters in the word banana, using Counter. Then print how many times the letter z appears, using the same Counter. Exercise 2, Strip the punctuation: The text is a short greeting full of punctuation. Lowercase it, remove the punctuation using string dot punctuation, split it, and print the single most common word. Exercise 3, Skip the stop words: Count the words in the text, but skip any word in the stop words set. Print the most common words of the result. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:04–4:24

Great work. In this lecture you learned to normalize text before counting words, count items with collections.Counter and get the top results with most common(n). Next up: Safely Parse an API Response. See you there.
