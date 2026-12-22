# Lecture 81: Config, Secrets and the Main Guard

**Section 8: Python Best Practices**  ·  Video length 5:22  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 81: Config, Secrets and the Main Guard. A single API key pushed to GitHub can be found and abused within minutes. This lesson shows how to keep secrets out of your code and structure scripts like a professional.

## Slide 2 · What you'll learn · 0:23–0:42

By the end of this lecture you'll be able to: read secrets and settings from environment variables, give settings safe defaults and convert their types and guard start-up code with the main check.

## Slide 3 · The big idea · 0:42–1:31

Here's the idea. Keep secrets, like API keys and passwords, out of your code. Read them from environment variables instead, and keep real keys out of Git by using a dot env file listed in your git ignore file. Put the start up code under the main guard, so the file can be imported without running. Also work in a virtual environment and list your packages in a requirements file. The key points: never hard code secrets. Read settings with get env and a safe default. Keep real keys out of Git. And guard your start up code.

## Slide 4 · Code walkthrough · 1:31–2:11

Let's look at the code. Load settings reads three values from the environment. The API key has no default, so it is None when not set, and it is never hard coded. Debug defaults to false, and timeout defaults to ten, converted to an integer. The main function loads the settings, warns if the key is missing, and prints the others. Last, the main guard calls main only when the file is run directly, not when it is imported.

## Slide 5 · Run it: the output · 2:11–2:38

Now let's run it. Here's what Python prints. The API key is not set in this environment, so we see the warning telling us to set it outside the code. Debug and timeout fall back to their defaults, false and ten. If you set those environment variables, the output changes.

## Slide 6 · Tips and good habits · 2:38–3:10

A tool tip: if a key was ever committed to GitHub, treat it as leaked. Revoke it and create a new one, because deleting the commit is not enough. In practice, use this checklist: a virtual environment, a requirements file, a git ignore file that excludes your env file, secrets in environment variables, tests, ruff for style and mypy for types.

## Slide 7 · Remember this · 3:10–3:28

If you remember one thing from this lecture, make it this. Read secrets from environment variables, never from your source code. And guard your start up code with the main check.

## Slide 8 · Lab time · 3:28–4:51

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Read with a default: Read the app port setting with get env and a default of eight thousand, convert it to an integer and print it. Then set the app port in the environment to nine thousand, and read and print it again. Exercise 2, Parse an on or off flag: Write a function called env flag that returns True when the variable is one, true or yes, in any case, and the default when it is missing. Set feature x to yes, then print the flag for feature x and for a missing flag. Exercise 3, Mask a secret, guard main: Write a function called mask that hides all but the last four characters of a secret with stars. In a main function, set a fake demo key in the environment and print the masked key. Call main only under the main guard. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:51–5:22

Great work. In this lecture you learned to read secrets and settings from environment variables, give settings safe defaults and convert their types and guard start-up code with the main check. That's the last lecture of the course. Congratulations on finishing! Keep building projects, keep practising interview answers, and come back to any lecture whenever you need a refresher.
