# Lecture 40: What Does range Return?

**Section 4: Interview Q&A: Basics**  ·  Video length 4:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 40: What Does range Return?. Range is in almost every loop you write. Knowing that it does not build a list is a classic interview point, and it explains why huge ranges are cheap.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: explain why range is lazy and not a list, use len, indexing and in on a range and count down with a negative step.

## Slide 3 · The big idea · 0:41–1:25

Here's the interview question: what does range return, and does it create a list? Range returns a lazy range object that produces numbers on demand, so even a range of ten to the power of twelve uses almost no memory. It still supports len, indexing, slicing and membership tests. When you need the numbers stored, convert it with list. The key points: range is lazy, not a list. Huge ranges are cheap. It supports len, indexing and the in operator. And list turns it into real numbers.

## Slide 4 · Code walkthrough · 1:25–2:05

Let's look at the code. We make a range from one up to ten, in steps of three. Printing it shows the range itself, not numbers. List turns it into one, four, seven, and len gives three. Next, we make a range of ten to the power of twelve and print only its type name, which uses almost no memory. Then we test whether five is in a range. Last, a negative step counts down from three to one.

## Slide 5 · Run it: the output · 2:05–2:29

Now let's run it. Here's what Python prints. The range object, then the list one, four, seven, and its length three. Then the type name range, even for a trillion numbers. Then True for the membership test, and three, two, one counting down.

## Slide 6 · Tips and good habits · 2:29–2:56

A likely follow up is about Python two. Back then, range built a full list, and x range was the lazy version. In Python three, range is lazy, and x range is gone. And in one line: range is a lazy sequence, not a list. It makes numbers on demand.

## Slide 7 · Remember this · 2:56–3:18

If you remember one thing from this lecture, make it this. Range returns a lazy range object that makes numbers on demand, so even a huge range uses almost no memory. Use list when you need the numbers stored.

## Slide 8 · Lab time · 3:18–4:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Range facts: Make a range from zero up to twenty in steps of five. Print it as a list, its length, and the item at index two, all on one line. Exercise 2, Slicing gives a range: Slice a range of ten from two to eight in steps of two. Print the slice itself, and then the list of it, on one line. Notice that the slice is still a range. Exercise 3, Huge but cheap: Make a range from zero up to ten to the power of twelve, in steps of seven. Without building a list, print whether its length is over ten to the power of ten, and whether seven hundred and seven hundred one are in it. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:30–4:53

Great work. In this lecture you learned to explain why range is lazy and not a list, use len, indexing and in on a range and count down with a negative step. Next up: Try, Except, Else, Finally. See you there.
