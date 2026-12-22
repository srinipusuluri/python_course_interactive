# Lecture 45: F-Strings

**Section 12B: Advanced Strings & Formatting**  ·  Video length 3:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 45: F-Strings. Most programs end by showing text to someone. F-strings let you drop values straight into a sentence and format them neatly in one line.

## Slide 2 · What you'll learn · 0:18–0:39

By the end of this lecture you'll be able to: insert variables and expressions into f-strings, format decimals, thousands and alignment after a colon and show a name and its value with the debug form.

## Slide 3 · The big idea · 0:39–1:05

f-strings place expressions inside {curly braces} in a string that starts with f. You can also control formatting after a colon. Here are the key points. Start the string with f. {price * qty:.2f} gives two decimals. {n:,} adds thousands separators. {name=} prints name and value.

## Slide 4 · Code walkthrough · 1:05–1:42

Let's look at the code. We set a name, a price and a quantity. The first f-string drops in the name. The second multiplies price by quantity and shows two decimals. The third adds commas as thousands separators. The fourth aligns one word to the left and one to the right in eight spaces. The last uses the equals sign to print the variable name and its value together.

## Slide 5 · Run it: the output · 1:42–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: 19.5 times 3 shows as 58.50 with two decimals. name= prints the quoted value 'Maya'.

## Slide 6 · Tips and good habits · 2:01–2:23

A quick tip: Use {value:.2f} for decimals, {value:,} for thousands separators and {value:>8} for alignment. And a good habit to build: An f-string is evaluated when the line runs, so it always shows the current values.

## Slide 7 · Remember this · 2:23–2:39

If you remember one thing from this lecture, make it this. f-strings place expressions inside {curly braces} in a string that starts with f.

## Slide 8 · Lab time · 2:39–3:29

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Receipt line: Print item, qty, price and the line total in one f-string, like Notebook: 4 x 2.50 = 10.00. Exercise 2, Aligned scores: Print each name left-aligned in 8 spaces and each score right-aligned in 5, with a | between them. Exercise 3, Progress report: Print done with the debug form {done=}, then the share done/total as a percent with one decimal, then revenue with commas and two decimals. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:29–3:53

Great work. In this lecture you learned to insert variables and expressions into f-strings, format decimals, thousands and alignment after a colon and show a name and its value with the debug form. Next up: String Formatting with format(). See you there.
