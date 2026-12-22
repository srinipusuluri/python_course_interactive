# Lecture 6: Weather Information App

**Section 1: Python Projects**  ·  Video length 6:41  ·  12 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 6: Weather Information App. Most real programs talk to web services. In this project we ask a free weather service for the current temperature and wind in any city, with no API key needed.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: call a web API with requests and read its JSON, turn a city name into latitude and longitude and handle a missing city and network errors safely.

## Slide 3 · The big idea · 0:42–1:27

Here's the idea. We look up the current weather for any city, using the free Open Meteo service, which needs no API key. It works in two steps. The key points: first, a geocoding service turns the city name into latitude and longitude. Second, the forecast service returns the weather at those coordinates. Raise for status stops the program early if the server sends back an error. And a try and except block catches problems such as no internet, so the program reports the error instead of crashing.

## Slide 4 · Code walkthrough (1/4) · 1:27–2:05

Let's look at the code. We import requests, the library that calls web services. Our function takes a city name. Step one builds the geocoding web address with the city name inside it, and sends a get request with a ten second timeout. Raise for status checks the reply, and dot json turns it into a Python dictionary. If there are no results, we return a message saying the city was not found.

## Slide 5 · Code walkthrough (2/4) · 2:05–2:39

Next we take the first match from the results and read its latitude, its longitude and a readable name with the region and country. Step two asks the forecast service for the weather. Notice that this time we pass the settings as a params dictionary, and requests builds the address for us. Again we check the status and turn the reply into a dictionary.

## Slide 6 · Code walkthrough (3/4) · 2:39–3:07

From the reply we pick out the current weather section. Then the function returns a small dictionary with only the values we want to show: the city name, the temperature, the wind speed and the time of the reading. Returning just these four values keeps the rest of the program simple.

## Slide 7 · Code walkthrough (4/4) · 3:07–3:41

Finally we run it for Tokyo inside a try block. If the result is a dictionary, the lookup worked, so we print one tidy line with the city, the temperature in degrees Celsius, the wind speed and the update time. If it's a string, that's our not found message, so we print it. Any other problem, such as no internet, lands in the except block.

## Slide 8 · Run it: the output · 3:41–4:07

Now let's run it. Here's an example of what Python prints. Your numbers will be different, because this is live data from the internet. Notice the full place name with region and country, then the temperature in degrees Celsius, the wind speed, and when the reading was taken.

## Slide 9 · Tips and good habits · 4:07–4:39

A few project facts. This is a beginner project that uses the requests library. It needs internet, but Open Meteo is free and needs no API key. And a good habit: break the job into steps, first the coordinates, then the weather. Always set a timeout and check the status, so a slow or failed request can't hang your program.

## Slide 10 · Remember this · 4:39–5:05

If you remember one thing from this lecture, make it this. Calling an API means building the request, sending it with a timeout, checking the status, and reading the JSON. And you can chain two calls when the first one gives you what the second one needs.

## Slide 11 · Lab time · 5:05–6:17

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Read a JSON reply: The reply string holds a saved weather response. Parse it with json dot loads, and print the temperature and the wind speed from the current weather section. Exercise 2, Build the query string: Write a function called build url that joins the params dictionary as key and value pairs, separated by ampersands, and adds them after a question mark. Print the address for Tokyo's latitude and longitude, with current weather set to true. Exercise 3, Lookup with a fallback: Using the places dictionary as a pretend geocoder, write a function called find city that returns the latitude and longitude, or a could not find message with the name. Print the result for Tokyo, and for Atlantis. Pause the video, try all three, then check your answers against the solution file.

## Slide 12 · Recap · 6:17–6:41

Great work. In this lecture you learned to call a web API with requests and read its JSON, turn a city name into latitude and longitude and handle a missing city and network errors safely. Next up: PDF Text Extractor. See you there.
