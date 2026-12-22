# Lecture 90: The Facade Pattern

**Section 12F: Design Patterns**  ·  Video length 3:45  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 90: The Facade Pattern. Many tasks need several systems working in the right order. A Facade gives callers one simple method and hides the complicated steps behind it.

## Slide 2 · What you'll learn · 0:19–0:41

By the end of this lecture you'll be able to: explain how a facade simplifies a multi-step process, build one class method that calls several subsystems and keep the subsystems usable on their own behind it.

## Slide 3 · The big idea · 0:41–1:07

Facade is a structural pattern that offers one simple method in front of several complicated parts. Here are the key points. One simple door to many parts. The facade calls parts in order. Callers no longer know every step. Parts still work on their own.

## Slide 4 · Code walkthrough · 1:07–1:45

Let's look at the code. There are three separate classes. Inventory reserves an item, Payment charges an amount, and Shipping ships the item. Each one prints what it did. The OrderFacade has one method, place order. It reserves the item, charges the payment and ships it, always in that order. The caller only writes one line, order facade place order with a book and twenty dollars, and all three steps happen.

## Slide 5 · Run it: the output · 1:45–2:04

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Three lines print from one place_order call. The steps run in order: reserve, charge, ship.

## Slide 6 · Tips and good habits · 2:04–2:23

A quick tip: Use it to hide a multi-step process from the caller. And a good habit to build: The parts still exist; the facade just makes the common path easy.

## Slide 7 · Remember this · 2:23–2:40

If you remember one thing from this lecture, make it this. Facade is a structural pattern that offers one simple method in front of several complicated parts.

## Slide 8 · Lab time · 2:40–3:21

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Morning routine: Write a MorningFacade with start_day() that calls Alarm().stop() then Coffee().brew(). Call start_day(). Exercise 2, Home theater: Write TheaterFacade.watch(movie) that calls lights.dim(), screen.down() and player.play(movie). Call watch("Up"). Exercise 3, Signup facade: Write SignupFacade.register(email) that uses the three helpers and returns their results in a list. Print the list for "a@b.com". Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:21–3:45

Great work. In this lecture you learned to explain how a facade simplifies a multi-step process, build one class method that calls several subsystems and keep the subsystems usable on their own behind it. Next up: The Observer Pattern. See you there.
