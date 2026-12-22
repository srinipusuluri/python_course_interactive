# Lecture 28: Project: Password Generator

**Section 11: Beginner Projects**  ·  Video length 4:13  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 28: Project: Password Generator. Weak passwords are easy to guess. In this project you build a small tool that creates strong random passwords in a few lines of Python.

## Slide 2 · What you'll learn · 0:20–0:43

By the end of this lecture you'll be able to: combine letter, digit and symbol groups from string, build a password one character at a time in a loop and explain why secrets is safer than random for passwords.

## Slide 3 · The big idea · 0:43–1:13

Build a password generator that creates a strong random password. This project combines strings, loops, user input, and Python's secrets module, which is designed for security-sensitive random choices. Here are the key points. string.ascii_letters holds all letters. secrets.choice() picks hard-to-guess items. A for loop adds one character each time. Longer passwords are harder to crack.

## Slide 4 · Code walkthrough · 1:13–1:50

Let's look at the code. We import string for ready-made character groups, and secrets for safe random choices. input asks for the length, and int turns the text into a number. If it is under eight we stop. Otherwise we join letters, digits and punctuation into one string, start with an empty password, and loop once per character, adding one random pick each time. Finally we print the password.

## Slide 5 · Run it: the output · 1:50–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The password has exactly the length you typed. Each run prints a different password.

## Slide 6 · Tips and good habits · 2:09–2:38

A quick tip: Try a length of 16 or more. Never use a password generated in a public demo for a real account; use a trusted password manager. And a good habit to build: Use secrets rather than random when generating security-related values. Increase length to make passwords harder to guess.

## Slide 7 · Remember this · 2:38–2:55

If you remember one thing from this lecture, make it this. secrets.choice() selects unpredictable characters; a loop builds the password one character at a time.

## Slide 8 · Lab time · 2:55–3:47

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Count the characters: Join string.ascii_letters, string.digits and string.punctuation into one string and print how many characters it holds. Exercise 2, Seeded practice password: After random.seed(42), build a 10 character password from letters and digits with random.choice in a loop. Print it and its length. Exercise 3, Strength checker: For each password in the list, print it with strong if it has 8+ characters, a digit, a capital letter and a symbol, otherwise weak. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:47–4:13

Great work. In this lecture you learned to combine letter, digit and symbol groups from string, build a password one character at a time in a loop and explain why secrets is safer than random for passwords. Next up: Project: Number Guessing Game. See you there.
