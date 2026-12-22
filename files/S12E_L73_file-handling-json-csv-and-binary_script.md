# Lecture 73: File Handling: JSON, CSV and Binary

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:22  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 73: File Handling: JSON, CSV and Binary. Real programs save settings, export tables and read raw data. Python handles text, JSON, CSV and binary files with just a few simple tools.

## Slide 2 · What you'll learn · 0:21–0:44

By the end of this lecture you'll be able to: read and write JSON files with json.dump and json.load, write and read CSV rows with DictWriter and DictReader and store raw bytes using the binary modes wb and rb.

## Slide 3 · The big idea · 0:44–1:16

Python can read and write text, JSON, CSV and binary files. Use with open(...) so files close automatically, and the json and csv modules for structured data. Here are the key points. with open(...) closes the file for you. json for settings, csv for tables. Pass newline="" when opening CSV files. "wb" and "rb" work with raw bytes.

## Slide 4 · Code walkthrough · 1:16–1:57

Let's look at the code. First we make a temporary folder so nothing clutters your disk. For JSON, json dump writes a dictionary to config dot json, and json load reads it back. For CSV, a DictWriter writes a header row and two score rows. Then a DictReader reads them back, and we keep just the names. For binary, we write three bytes and read them back, which Python shows as the bytes for Hi with an exclamation mark.

## Slide 5 · Run it: the output · 1:57–2:17

Now let's run it. Here's what Python prints. Take a look at the output, and notice: json.load gave back a normal dictionary. The bytes 72, 105 and 33 read back as b'Hi!'.

## Slide 6 · Tips and good habits · 2:17–2:37

A quick tip: Open binary files with 'rb' / 'wb' and always give CSV files newline=''. And a good habit to build: JSON for settings, CSV for tables, binary for raw bytes.

## Slide 7 · Remember this · 2:37–2:52

If you remember one thing from this lecture, make it this. Python can read and write text, JSON, CSV and binary files.

## Slide 8 · Lab time · 2:52–3:55

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Text file round trip: In a tempfile.TemporaryDirectory, write lines to notes.txt, one per line. Read the file back and print how many lines it has and the last line. Exercise 2, Update a JSON config: In a temporary folder, save settings as JSON, load it, set volume to 8, save it again, then load the file once more and print the dictionary. Exercise 3, Total a CSV column: Write rows to a CSV file in a temporary folder with csv.writer, read it back with csv.DictReader, then print the item count and the total price with two decimals. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:55–4:22

Great work. In this lecture you learned to read and write JSON files with json.dump and json.load, write and read CSV rows with DictWriter and DictReader and store raw bytes using the binary modes wb and rb. Next up: Creating Your Own Modules and Packages. See you there.
