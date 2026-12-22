# Lecture 46: String Formatting with format()

**Section 12B: Advanced Strings & Formatting**  ·  Video length 3:44  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 46: String Formatting with format(). Sometimes the text template lives apart from the data, like in a config file. The format method fills placeholders in any template you hand it.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: fill placeholders by order, by position and by name, apply width and precision specs inside placeholders and reuse one template string with different data.

## Slide 3 · The big idea · 0:41–1:06

str.format() fills {} placeholders with values. It supports positions, names and format specs, and works in all Python 3 versions. Here are the key points. {} fills in order. {1} and {0} pick by position. {name} fills by keyword. {:>6.1f} sets width and decimals.

## Slide 4 · Code walkthrough · 1:06–1:41

Let's look at the code. The first line fills two empty placeholders in order. The second uses position numbers, so A prints before B. The third fills placeholders by name. The fourth right-aligns a number in six spaces with one decimal, then adds a percent sign. Finally a template string is stored in a variable and filled with a user and an order number.

## Slide 5 · Run it: the output · 1:41–2:02

Now let's run it. Here's what Python prints. Take a look at the output, and notice: {1} before {0} swaps the order, so A comes first. 87.456 is rounded to 87.5 with spaces in front.

## Slide 6 · Tips and good habits · 2:02–2:23

A quick tip: Use named placeholders when a template is reused or comes from configuration. And a good habit to build: format() is useful when the template string is stored separately from the data.

## Slide 7 · Remember this · 2:23–2:36

If you remember one thing from this lecture, make it this. str.format() fills {} placeholders with values.

## Slide 8 · Lab time · 2:36–3:21

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Fill in order: Use format() with empty {} placeholders to print Ana has 5 apples. Exercise 2, Reuse a template: Fill template for each person in people and print one line each. The score should show one decimal. Exercise 3, Fill from a dict: Fill the template with the dict using **data and print it. Then print "{0}{1}{0}".format("ab", "-"). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:21–3:44

Great work. In this lecture you learned to fill placeholders by order, by position and by name, apply width and precision specs inside placeholders and reuse one template string with different data. Next up: Raw Strings. See you there.
