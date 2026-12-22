# Lecture 50: Regular Expressions

**Section 12B: Advanced Strings & Formatting**  ·  Video length 3:51  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 50: Regular Expressions. Finding every email or phone number in a page of text by hand is slow. Regular expressions describe the pattern once and let Python do the searching.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: find every match of a pattern with re.findall(), capture parts of a match with groups and re.search() and replace matching text with re.sub().

## Slide 3 · The big idea · 0:40–1:07

The re module finds and transforms text patterns. re.findall returns all matches, re.sub replaces them and groups capture parts of a match. Here are the key points. \d matches a digit, \w a word char. {3} means exactly three times. Parentheses create groups. re.sub() replaces every match.

## Slide 4 · Code walkthrough · 1:07–1:44

Let's look at the code. text holds two emails and a phone number. The first findall pattern matches word characters and dots, an at sign, then a domain, so it returns both emails. The second matches three digits, dash, three digits, dash, four digits. re dot search with parentheses captures groups, and we print group one and group three. Last, re dot sub swaps every digit for a hash.

## Slide 5 · Run it: the output · 1:44–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: findall returns a list, even for one phone number. Every digit in Card 1234 is replaced by #.

## Slide 6 · Tips and good habits · 2:05–2:24

A quick tip: Write patterns as raw strings (r'...') to avoid backslash problems. And a good habit to build: A regex describes a pattern; re.findall, re.search and re.sub apply it.

## Slide 7 · Remember this · 2:24–2:38

If you remember one thing from this lecture, make it this. The re module finds and transforms text patterns.

## Slide 8 · Lab time · 2:38–3:28

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Find all numbers: Use re.findall with \d+ to print every number in text as a list. Exercise 2, Split a date: Use re.search with three groups to pull the year, month and day out of text and print them on one line. Exercise 3, Mask phone numbers: Use re.sub with a group to hide all but the last four digits of each phone number, like XXX-XXX-0199. Print the result. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:28–3:51

Great work. In this lecture you learned to find every match of a pattern with re.findall(), capture parts of a match with groups and re.search() and replace matching text with re.sub(). Next up: String Interpolation. See you there.
