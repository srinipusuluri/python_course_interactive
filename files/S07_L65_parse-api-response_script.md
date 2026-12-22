# Lecture 65: Safely Parse an API Response

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 4:42  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 65: Safely Parse an API Response. Real APIs send back data with missing fields, empty lists and sometimes broken JSON. Code that reads it safely is what separates a demo from production.

## Slide 2 · What you'll learn · 0:20–0:37

By the end of this lecture you'll be able to: parse JSON text with json.loads, read optional keys safely with get and defaults and catch invalid JSON with JSONDecodeError.

## Slide 3 · The big idea · 0:37–1:23

Here's the interview question: an API returns JSON where some fields may be missing. How do you read it safely? The answer: parse it with json dot loads, then use the get method with defaults for optional keys, and check lists before you index them. Wrap parsing in try and except to catch a JSON decode error. The key points: get with a default never raises a key error. Chain get calls with an empty dictionary for nested data. Check a list is not empty before indexing. And catch invalid JSON.

## Slide 4 · Code walkthrough · 1:23–2:04

Let's look at the code. The raw text holds a user with a name and a city, and an empty orders list. We parse it with json dot loads. Then we chain two get calls to reach the address, with an empty dictionary as the default. We print the city, and the zip code, which falls back to n slash a. Next we index orders only if the list is not empty. Finally we catch the error from bad JSON.

## Slide 5 · Run it: the output · 2:04–2:25

Now let's run it. Here's what Python prints. Dallas, and then n slash a, because there is no zip code. Then None, because orders is empty. And finally a clear Invalid JSON message, instead of a crash.

## Slide 6 · Tips and good habits · 2:25–2:52

A likely follow-up: for large projects, mention a schema validation library such as pydantic. It checks types and required fields in one place, with clear error messages. To say it in one line: use get with defaults for optional keys, guard lists before indexing, and catch the JSON decode error.

## Slide 7 · Remember this · 2:52–3:13

If you remember one thing from this lecture, make it this. Parse with json dot loads, read optional keys with get and a default, check lists before indexing, and catch the JSON decode error for invalid input.

## Slide 8 · Lab time · 3:13–4:21

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Defaults with get: Parse a small JSON text that only has a name. Predict, then print the name and the age, using get with a default of zero for the missing age. Exercise 2, Safe nested lookups: Write a function called safe city that parses the text and returns the user's city, or unknown if any level is missing. Use chained get calls, and test it on the three samples. Exercise 3, Catch bad JSON: Write a function called parse or none that returns the parsed data, or None when a JSON decode error is raised. Print the result for a valid object, and for some text that is not JSON. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:21–4:42

Great work. In this lecture you learned to parse JSON text with json.loads, read optional keys safely with get and defaults and catch invalid JSON with JSONDecodeError. Next up: Retry with Exponential Backoff. See you there.
