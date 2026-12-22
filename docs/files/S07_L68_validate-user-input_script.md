# Lecture 68: Validate User Input

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 5:28  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 68: Validate User Input. Every app that accepts user input must check it before trusting it. This question tests regular expressions, clean data and good error handling all at once.

## Slide 2 · What you'll learn · 0:19–0:38

By the end of this lecture you'll be able to: check the shape of an email with re.fullmatch, normalize data before storing it and raise a clear custom exception for bad input.

## Slide 3 · The big idea · 0:38–1:24

Here's the interview question: how do you validate user input, such as emails and phone numbers? The answer: use regular expressions to check the basic format, normalize the data, and raise a clear custom exception when it is invalid. Real systems also confirm an email by sending a message, because a regular expression only checks the shape. The key points: full match checks the whole string. Normalize by lowercasing emails and keeping only the digits of a phone number. A custom exception makes errors clear. And a pattern checks shape only.

## Slide 4 · Code walkthrough (1/2) · 1:24–2:04

Let's look at the code. We import the re module and define a Validation Error class based on Exception. The validate user function first checks the email with re dot full match. If it does not match, it raises a Validation Error with a clear message. Next it removes every character that is not a digit from the phone. If there are not exactly ten digits, it raises an error. Otherwise it returns the lowercase email and the digits.

## Slide 5 · Code walkthrough (2/2) · 2:04–2:37

Now we test it. The samples list holds three pairs of email and phone. The first pair is valid, the second has a bad email, and the third has a phone that is too short. For each pair we try to validate it and print the result. If a Validation Error is raised, we catch it and print Rejected, followed by the message.

## Slide 6 · Run it: the output · 2:37–3:00

Now let's run it. Here's what Python prints. The first user is valid, with a lowercase email and a phone of only digits. The second is rejected for an invalid email, and the third because the phone does not have ten digits.

## Slide 7 · Tips and good habits · 3:00–3:31

A likely follow-up: keep validation separate from the code that uses the data. A small validate function can be tested on its own, reused in many places, and changed without touching the rest of the program. To say it in one line: validate the format, normalize the data, and raise a clear error when the input is wrong.

## Slide 8 · Remember this · 3:31–3:50

If you remember one thing from this lecture, make it this. Check the format with a regular expression, normalize the data, and raise a clear custom exception when the input is invalid.

## Slide 9 · Lab time · 3:50–5:06

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Normalize a phone: Use re dot sub to keep only the digits of a phone number written with brackets, spaces and a dash. Predict, then print the digits and how many there are. Exercise 2, Check the email shape: Write a function called is email that returns True only if the string fully matches the email pattern from the lesson. Print the result for three samples: one valid, one with no at sign, and one with no dot. Exercise 3, Raise a clear error: Define an Age Error class based on Value Error. Write a function called validate age that returns the number if the text is all digits and at most one hundred twenty, and otherwise raises an Age Error. Test three samples, and print Rejected on errors. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:06–5:28

Great work. In this lecture you learned to check the shape of an email with re.fullmatch, normalize data before storing it and raise a clear custom exception for bad input. Next up: Build a Rate Limiter. See you there.
