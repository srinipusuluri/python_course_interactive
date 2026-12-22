# Lecture 36: The map() Function

**Section 12A: Advanced Functions & Expressions**  ·  Video length 3:58  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 36: The map() Function. When every item in a list needs the same change, map does it for you. You hand it a function and a list, and it transforms each item.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: apply a function to every item with map(), turn the lazy map result into a list and use built-in functions like str.title with map().

## Slide 3 · The big idea · 0:42–1:07

map(function, iterable) applies a function to every item and returns a lazy iterator. Wrap it in list() to see the results. Here are the key points. map(function, iterable). Returns a lazy iterator. Wrap it in list() to see results. It never removes items.

## Slide 4 · Code walkthrough · 1:07–1:45

Let's look at the code. prices holds three numbers. map applies a lambda to each price, multiplying by one point zero eight to add eight percent tax, and rounding to two decimals. list turns the result into a real list we can print. Then names holds two lowercase names. This time we pass str dot title straight into map, with no lambda needed, and each name gets a capital first letter.

## Slide 5 · Run it: the output · 1:45–2:06

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Each price grew by 8 percent, rounded to 2 places. str.title capitalised Ana and Bob without a lambda.

## Slide 6 · Tips and good habits · 2:06–2:28

A quick tip: A list comprehension often reads more clearly, but map is neat when you already have a named function. And a good habit to build: map transforms every item; it does not remove any.

## Slide 7 · Remember this · 2:28–2:44

If you remember one thing from this lecture, make it this. map(function, iterable) applies a function to every item and returns a lazy iterator.

## Slide 8 · Lab time · 2:44–3:35

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Square numbers: Use map with a lambda to square every number in nums. Print the result as a list. Exercise 2, Strings to ints: Use map with int to turn data into numbers. Print the list, then print its sum. Exercise 3, Two lists at once: map can take two lists. Multiply each price by its quantity with map and a two-argument lambda. Print the list of totals, then the grand total. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:35–3:58

Great work. In this lecture you learned to apply a function to every item with map(), turn the lazy map result into a list and use built-in functions like str.title with map(). Next up: The filter() Function. See you there.
