# Lecture 61: Equality, Hashing and Dict Keys

**Section 6: Interview Q&A: Complex**  ·  Video length 5:18  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 61: Equality, Hashing and Dict Keys. Using your own objects as dictionary keys or in sets is common, and it breaks in confusing ways if you get this wrong. Let's learn the one rule that keeps it working.

## Slide 2 · What you'll learn · 0:23–0:44

By the end of this lecture you'll be able to: explain how equality and hashing work together, make a class usable in sets and as dict keys and spot why eq alone makes a class unhashable.

## Slide 3 · The big idea · 0:44–1:29

Here's the interview question: how do the eq and hash methods work together, and when can an object be a dictionary key? Here's the answer. A hashable object has a hash that never changes, and equal objects must have equal hashes. If you define eq without hash, Python sets hash to None, and the class becomes unhashable. The key points: equal objects need equal hashes. A hash must stay the same. Defining eq alone removes the hash. So base both methods on the same fields, ones that never change.

## Slide 4 · Code walkthrough (1/2) · 1:29–2:08

Let's look at the code. Point stores x and y. Its eq method says two points are equal when both are points with the same coordinates. Its hash method hashes the same pair, so equal points get equal hashes. We put a point in a set and check that a new, equal point is found. Then a set of two equal points has a length of one. Finally, the Bad class defines eq but no hash.

## Slide 5 · Code walkthrough (2/2) · 2:08–2:30

Next, we try to put a Bad object in a set. Because Bad defined eq without hash, Python set its hash to None, so this raises a TypeError. The except block catches the error and prints its message.

## Slide 6 · Run it: the output · 2:30–2:50

Now let's run it. Here's what Python prints. True, because an equal point is found in the set. Then one, because the two equal points collapse into one. Finally, the error: unhashable type, Bad.

## Slide 7 · Tips and good habits · 2:50–3:18

A likely follow-up is the core rule: if a equals b, then the hash of a must equal the hash of b. Unequal objects may share a hash, but equal ones never differ. And to say it in one line: define eq and hash together, based on the same fields that never change.

## Slide 8 · Remember this · 3:18–3:39

If you remember one thing from this lecture, make it this. Equal objects must have equal hashes, and a hash must never change. So define eq and hash together, on the same fields that never change.

## Slide 9 · Lab time · 3:39–4:54

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Equal but not hashable: Give the Card class an eq method that compares rank, and no hash method. Predict, then print whether Card's hash is None, and whether two cards of rank five are equal, each on its own line. Exercise 2, Make it hashable: Write a class called H Card with eq and hash methods, both based on rank. Put two cards of rank five and one of rank seven in a set, and print its length. Exercise 3, Objects as dict keys: Make a dictionary called names that maps a card of rank five to the word five. Look it up with a brand new card of rank five and print the value. Then print what get returns for a card of rank nine. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:54–5:18

Great work. In this lecture you learned to explain how equality and hashing work together, make a class usable in sets and as dict keys and spot why eq alone makes a class unhashable. Next up: Process a Huge Log File. See you there.
