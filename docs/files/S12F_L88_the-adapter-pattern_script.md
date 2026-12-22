# Lecture 88: The Adapter Pattern

**Section 12F: Design Patterns**  ·  Video length 4:01  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 88: The Adapter Pattern. Sometimes a class you need speaks the wrong language for your code. An Adapter wraps it and translates, so you can plug it in without changing it.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: explain how an adapter fixes a mismatched interface, wrap an existing object and translate its method calls and use adapted objects anywhere the expected interface fits.

## Slide 3 · The big idea · 0:43–1:12

Adapter is a structural pattern that lets an object with the wrong interface work with your code by wrapping it. Here are the key points. Adapter wraps an object you cannot change. It offers the method your code expects. Calls are translated, not new features. Great for old or third-party classes.

## Slide 4 · Code walkthrough · 1:12–1:48

Let's look at the code. CelsiusSensor is an existing class we cannot change, and it only reads Celsius. Our show function only understands a read Fahrenheit method. The FahrenheitAdapter stores the sensor. Its read Fahrenheit method asks the sensor for Celsius and converts it by multiplying by nine fifths and adding thirty two. At the end we wrap the sensor in the adapter and pass it to show.

## Slide 5 · Run it: the output · 1:48–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 25 Celsius is shown as 77.0 Fahrenheit. The value is a float because of the division.

## Slide 6 · Tips and good habits · 2:08–2:28

A quick tip: Use it to plug in an old or third-party class without changing it. And a good habit to build: The adapter translates calls; it does not add new features.

## Slide 7 · Remember this · 2:28–2:47

If you remember one thing from this lecture, make it this. Adapter is a structural pattern that lets an object with the wrong interface work with your code by wrapping it.

## Slide 8 · Lab time · 2:47–3:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Kilometres to miles: Write MilesAdapter that wraps KmTracker and offers distance_miles(), returning km * 0.621 rounded to 1 place. Print it for the tracker. Exercise 2, Rename a method: OldPrinter has print_text(msg). Our code calls write(msg). Write PrinterAdapter so write works, then call write("Hello adapter"). Exercise 3, Mixed devices: show(d) calls d.read_fahrenheit(). Make a list with FSensor() and an adapted CSensor(), loop over it and call show on each. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:37–4:01

Great work. In this lecture you learned to explain how an adapter fixes a mismatched interface, wrap an existing object and translate its method calls and use adapted objects anywhere the expected interface fits. Next up: The Decorator Pattern. See you there.
