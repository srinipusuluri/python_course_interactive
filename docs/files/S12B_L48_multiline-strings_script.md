# Lecture 48: Multiline Strings

**Section 12B: Advanced Strings & Formatting**  ·  Video length 3:44  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 48: Multiline Strings. Emails, SQL queries and help messages often span several lines. Triple quotes let you write them naturally, with the line breaks kept exactly as typed.

## Slide 2 · What you'll learn · 0:19–0:39

By the end of this lecture you'll be able to: write multiline text with triple quotes, count and loop over lines with splitlines() and tidy extra blank lines with strip() and dedent().

## Slide 3 · The big idea · 0:39–1:08

Triple quotes let a string span several lines and keep the line breaks. They are often used for messages, SQL and docstrings. Here are the key points. Use """ or ''' for many lines. Line breaks are kept as typed. splitlines() gives a list of lines. strip() drops edge blank lines.

## Slide 4 · Code walkthrough · 1:08–1:40

Let's look at the code. message uses triple quotes, so its three lines print just as we typed them. splitlines breaks it into a list, and len counts three lines. query starts and ends with a blank line because of where the quotes sit. Calling strip on it removes those edge new lines, so the SQL prints cleanly.

## Slide 5 · Run it: the output · 1:40–1:59

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The message keeps its three separate lines. The query has no blank line before SELECT.

## Slide 6 · Tips and good habits · 1:59–2:16

A quick tip: Use .strip() and .splitlines() to tidy the text. And a good habit to build: Triple-quoted strings keep new lines exactly as typed.

## Slide 7 · Remember this · 2:16–2:32

If you remember one thing from this lecture, make it this. Triple quotes let a string span several lines and keep the line breaks.

## Slide 8 · Lab time · 2:32–3:21

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Short poem: Store a four line poem in a triple-quoted string, print it, then print how many lines it has. Exercise 2, Number the lines: Loop over notes.splitlines() with enumerate starting at 1 and print each line like 1: Buy milk. Exercise 3, Clean an indented block: Use textwrap.dedent() and strip() to remove the indentation and edge blank lines from block, then print it and its line count. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:21–3:44

Great work. In this lecture you learned to write multiline text with triple quotes, count and loop over lines with splitlines() and tidy extra blank lines with strip() and dedent(). Next up: Reverse and Step Slicing. See you there.
