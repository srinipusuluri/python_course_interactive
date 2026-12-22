# Lecture 3: Password Generator

**Section 1: Python Projects**  ·  Video length 4:51  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:17

Welcome to lecture 3: Password Generator. In this project we build a small tool that creates strong random passwords, using Python's secrets module, which is made for security.

## Slide 2 · What you'll learn · 0:17–0:35

By the end of this lecture you'll be able to: pick secure random characters with secrets, build an alphabet from the string module and retry until a password passes every check.

## Slide 3 · The big idea · 0:35–1:16

Here's the idea. We generate a secure random password with a length you choose. The program uses the secrets module, which is designed for security, instead of the random module. The key points: secrets dot choice picks characters that are hard to guess. The string module gives us ready-made letters, digits and symbols. Default parameters make the length and the symbols optional. And a while loop keeps trying until the password has a lowercase letter, an uppercase letter and a digit.

## Slide 4 · Code walkthrough (1/2) · 1:16–1:47

Let's look at the code. We import secrets for safe random choices and string for ready-made characters. The function takes a length of twelve by default, and a switch for symbols. If the length is under four, it raises a ValueError. Then it builds the alphabet from letters and digits, and adds a few symbols only when asked.

## Slide 5 · Code walkthrough (2/2) · 1:47–2:15

Next, the while loop. Each pass joins length random characters into one password. The if statement checks for at least one lowercase letter, one uppercase letter and one digit. When all three are there, the function returns the password. At the bottom we call it twice: sixteen characters with symbols, and eight without.

## Slide 6 · Run it: the output · 2:15–2:38

Now let's run it. Here's an example of what Python prints. Your passwords will be different, because they are random on every run. Notice that the second one is eight characters long and has no symbols, because we turned them off.

## Slide 7 · Tips and good habits · 2:38–3:06

A few project facts. This is a beginner project, and both libraries are built into Python, so there's nothing to install. And a good habit to build: never use the random module for passwords. The secrets module uses your operating system's secure random source. And longer passwords are much harder to guess.

## Slide 8 · Remember this · 3:06–3:25

If you remember one thing from this lecture, make it this. Use secrets, not random, for anything related to security. And a retry loop lets you enforce rules, like at least one digit.

## Slide 9 · Lab time · 3:25–4:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Build the alphabet: Build one string from the lowercase letters, the digits and three symbols. Print how many characters it has, and whether the letter z is in it. Exercise 2, Check the rules: Write a function called is strong that returns True only if the password has a lowercase letter, an uppercase letter and a digit. Test it on three sample passwords. Exercise 3, Passwords of any length: Use secrets dot choice to make passwords of length six, ten and fourteen from letters and digits. The passwords are random, so print only each length, and whether every character is a letter or a digit. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:30–4:51

Great work. In this lecture you learned to pick secure random characters with secrets, build an alphabet from the string module and retry until a password passes every check. Next up: Personal Expense Tracker. See you there.
