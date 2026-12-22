# Lecture 91: The Observer Pattern

**Section 12F: Design Patterns**  ·  Video length 3:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 91: The Observer Pattern. When something happens, many parts of a program may need to know. The Observer pattern lets them subscribe once and get told automatically, just like a video channel.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: explain how subscribers get notified automatically, store callbacks in a list and call each one on publish and add subscribers without changing the publisher code.

## Slide 3 · The big idea · 0:42–1:08

Observer is a behavioral pattern where subscribers are told automatically when something happens to the object they watch. Here are the key points. The subject keeps a list of subscribers. subscribe() adds a callback function. publish() calls every subscriber. Publisher ignores what each one does.

## Slide 4 · Code walkthrough · 1:08–1:46

Let's look at the code. Channel is the subject being watched. It starts with an empty list of subscribers. The subscribe method adds a callback function to that list. The publish method loops over the list and calls each callback with the video title. We create a channel and subscribe two small lambda functions, one for Maya and one for Arun. When we publish Python patterns, both of them are told.

## Slide 5 · Run it: the output · 1:46–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Both subscribers got the same video title. They are notified in the order they subscribed.

## Slide 6 · Tips and good habits · 2:05–2:22

A quick tip: Use it for notifications and event handling. And a good habit to build: The publisher does not need to know what each subscriber does.

## Slide 7 · Remember this · 2:22–2:40

If you remember one thing from this lecture, make it this. Observer is a behavioral pattern where subscribers are told automatically when something happens to the object they watch.

## Slide 8 · Lab time · 2:40–3:29

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, One subscriber: Create a Channel, subscribe a lambda that prints "New: <video>", then publish "Decorators". Exercise 2, Unsubscribe: Add unsubscribe(callback) to Channel. Subscribe functions a and b, publish "one", unsubscribe a, then publish "two". Exercise 3, Stock price alerts: Write Stock with subscribe(callback) and a set_price(p) that notifies subscribers with the new price. Subscribe a log list's append, set prices 10 then 12, and print the list. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:29–3:53

Great work. In this lecture you learned to explain how subscribers get notified automatically, store callbacks in a list and call each one on publish and add subscribers without changing the publisher code. Next up: The Strategy Pattern. See you there.
