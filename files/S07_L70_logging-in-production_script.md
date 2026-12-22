# Lecture 70: Logging vs Print in Production

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 4:45  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 70: Logging vs Print in Production. When something breaks in production at three in the morning, your logs are all you have. This lecture shows why the logging module beats print every time.

## Slide 2 · What you'll learn · 0:21–0:39

By the end of this lecture you'll be able to: explain what logging gives you that print lacks, set a level and format with logging.basicConfig and log with lazy percent-style arguments.

## Slide 3 · The big idea · 0:39–1:24

Here's the interview question: why use the logging module instead of print in production? The answer: logging gives you severity levels, timestamps, formatting, and many destinations, such as the console, files or a logging service. And you can switch messages on or off without changing code. Print has none of that, and is hard to filter or route. The key points: there are levels from debug up to critical. The level setting hides lower messages. Formats can add timestamps and names. And handlers send logs wherever you need them.

## Slide 4 · Code walkthrough · 1:24–2:04

Let's look at the code. We call logging dot basic config to send logs to standard output at the INFO level, with a format of the level name, a bar, and the message. Then we get a logger named orders. The process function logs an info message for each order. If the quantity is zero or less, it logs an error and returns False. Its debug message stays hidden at the INFO level. We process two orders.

## Slide 5 · Run it: the output · 2:04–2:26

Now let's run it. Here's what Python prints. Two INFO lines, one for each order, and one ERROR line for the order with a quantity of zero. Notice the debug message never appears, because we set the level to INFO.

## Slide 6 · Tips and good habits · 2:26–2:55

A likely follow-up: never log passwords, tokens or personal data, such as full emails or card numbers. Logs are copied, stored and read by many people, so mask sensitive values first. To say it in one line: use logging with levels, not print. You can filter, format and route messages without touching the code.

## Slide 7 · Remember this · 2:55–3:13

If you remember one thing from this lecture, make it this. Use logging, not print, in production. Levels, formats and handlers let you filter and route messages without changing your code.

## Slide 8 · Lab time · 3:13–4:23

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Levels filter messages: Configure logging to print to standard output at the WARNING level, with the level name and the message. Log one info message, one warning and one error. Predict which lines print. Exercise 2, Lazy formatting: Lower the root logger's level to INFO. Log a message about a payment, passing twenty five and seven as arguments instead of building the string yourself. Then print whether DEBUG messages are enabled. Exercise 3, Mask personal data: Write a function called mask that keeps the first letter and the domain of an email, and replaces the rest of the name with three stars. Log a login message at the INFO level with the masked email. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:23–4:45

Great work. In this lecture you learned to explain what logging gives you that print lacks, set a level and format with logging.basicConfig and log with lazy percent-style arguments. Next up: Unit Test Your Code. See you there.
