# Lecture 9: Website Data Extractor

**Section 1: Python Projects**  ·  Video length 7:17  ·  13 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:24

Welcome to lecture 9: Website Data Extractor. A lot of useful data lives on web pages, not in neat files. In this project we download a real practice website, pull out its headings, quotes and links, and save them as a tidy CSV table.

## Slide 2 · What you'll learn · 0:24–0:44

By the end of this lecture you'll be able to: download a web page safely with requests, find headings, quotes and links with BeautifulSoup and save the findings as rows in a CSV file.

## Slide 3 · The big idea · 0:44–1:26

Here's the idea. We extract headings and links from a web page and save them as structured CSV data, a table that any spreadsheet can open. The key points: requests dot get downloads the page, and a status code of two hundred means it worked. BeautifulSoup turns the raw HTML into something we can search. Find all collects every matching tag, such as the headings or the links. And the csv writer saves each finding as one row, under a header row.

## Slide 4 · Code walkthrough (1/5) · 1:26–2:03

Let's look at the code. We install requests and beautifulsoup4, then import them along with the csv module. Our target is quotes to scrape dot com, a small public site made for practicing scraping. We print which address we are fetching. Everything after this sits inside a try block, so a problem such as no internet won't crash the program. Then requests dot get downloads the page with a ten second timeout.

## Slide 5 · Code walkthrough (2/5) · 2:03–2:39

If the status code is two hundred, the page loaded. Response dot text is the raw HTML, and BeautifulSoup turns it into a searchable tree using Python's built in HTML parser. We make an empty list called rows for our findings. Then we loop over every heading tag, h1, h2 and h3, and add a row with the type heading and its plain text. Get text removes the tags.

## Slide 6 · Code walkthrough (3/5) · 2:39–3:18

Next we collect the quotes. On this site each quote sits in a span with the class text, so we add each one as a quote row. Then we loop over every link that has an address. If a link has no words, we use a placeholder. If its address starts with a slash, it's relative, so we put the site address in front. Each link becomes a row with its text and full address.

## Slide 7 · Code walkthrough (4/5) · 3:18–3:49

Now we save the findings. We open real page data dot csv for writing, with newline set to an empty string so the csv module controls line endings, and UTF eight encoding. The csv writer writes a header row with type, text and url, then all our rows at once. Finally we print how many rows were saved.

## Slide 8 · Code walkthrough (5/5) · 3:49–4:19

To check our work, we print a title, open the CSV file again, read its lines and print the header plus the first fifteen rows. If the status code was not two hundred, the else branch prints the failing code instead. And if anything at all went wrong, the except block at the bottom prints the reason.

## Slide 9 · Run it: the output · 4:19–4:47

Now let's run it. Here's an example of what Python prints. It needs an internet connection, and the number of rows can change if the website changes. Notice the success message with the row count, then the header and the first fifteen rows, each with a type, the text and a link address.

## Slide 10 · Tips and good habits · 4:47–5:20

A few project facts. This is a beginner plus project that uses requests and beautifulsoup4, which you install with pip. It saves a CSV file, and it needs internet but no API key. And a good habit: scrape politely. Check the website's terms and its robots file first, collect only what you need, and pause between requests so you don't overload the server.

## Slide 11 · Remember this · 5:20–5:42

If you remember one thing from this lecture, make it this. Scraping is three steps: download the HTML, search it with BeautifulSoup, and save what you find as CSV rows. And always check the site's terms and robots file first.

## Slide 12 · Lab time · 5:42–6:55

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Fix relative links: Some links start with a slash, which means they are relative. Loop over the links and put the base address in front of the ones that start with a slash. Print each final address. Exercise 2, Write rows as CSV: Write a header with type, text and url, and the rows below, using a csv writer. Write into an in memory string buffer instead of a real file. Then print the text in the buffer. Exercise 3, Parse HTML yourself: Make a subclass of the HTML parser class from Python's html module, and collect the address of every link tag in the page. Feed it the HTML, then print how many links it found, and the list of addresses. Pause the video, try all three, then check your answers against the solution file.

## Slide 13 · Recap · 6:55–7:17

Great work. In this lecture you learned to download a web page safely with requests, find headings, quotes and links with BeautifulSoup and save the findings as rows in a CSV file. Next up: House Price Predictor. See you there.
