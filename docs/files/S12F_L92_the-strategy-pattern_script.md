# Lecture 92: The Strategy Pattern

**Section 12F: Design Patterns**  ·  Video length 4:03  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 92: The Strategy Pattern. Long chains of if and elif rules are hard to change. The Strategy pattern lets you swap one rule for another while the rest of your code stays the same.

## Slide 2 · What you'll learn · 0:22–0:45

By the end of this lecture you'll be able to: explain how a strategy swaps one algorithm for another, pass functions as strategies into a shared function and replace an if and elif chain with a dict of strategies.

## Slide 3 · The big idea · 0:45–1:14

Strategy is a behavioral pattern that lets you swap one algorithm for another while the rest of the code stays the same. Here are the key points. Each strategy is one interchangeable rule. In Python a strategy can be a function. checkout(price, rule) works with any rule. Add rules without editing checkout.

## Slide 4 · Code walkthrough · 1:14–1:50

Let's look at the code. There are three pricing rules, each a small function. Regular keeps the price, student takes off twenty percent, and holiday takes off ten dollars. The checkout function does not care which rule it gets. It simply calls the strategy with the price. The loop passes each rule in turn with a price of one hundred, and prints the rule's name and the result.

## Slide 5 · Run it: the output · 1:50–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: student prints 80.0, a float from * 0.8. regular and holiday stay whole numbers.

## Slide 6 · Tips and good habits · 2:09–2:27

A quick tip: Use it to replace long if / elif chains of rules. And a good habit to build: In Python a strategy can simply be a function.

## Slide 7 · Remember this · 2:27–2:47

If you remember one thing from this lecture, make it this. Strategy is a behavioral pattern that lets you swap one algorithm for another while the rest of the code stays the same.

## Slide 8 · Lab time · 2:47–3:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Pick a rule: Write checkout(price, strategy) that returns strategy(price). Print checkout(50, half) using the half function. Exercise 2, Sort strategies: Sort words with two strategies passed as key: by length, then alphabetically ignoring case. Print both sorted lists. Exercise 3, Shipping by name: Put the three shipping rules in a dict keyed by name. For each name in ["ground", "air", "free"] print the name and the cost for weight 4. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:37–4:03

Great work. In this lecture you learned to explain how a strategy swaps one algorithm for another, pass functions as strategies into a shared function and replace an if and elif chain with a dict of strategies. Next up: The Command Pattern. See you there.
