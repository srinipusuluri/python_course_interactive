# Lecture 7: PDF Text Extractor

**Section 1: Python Projects**  ·  Video length 5:44  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 7: PDF Text Extractor. PDFs are everywhere, from invoices to research papers. In this project we pull the text out of a PDF, page by page, and save it to a plain text file that any program can search.

## Slide 2 · What you'll learn · 0:23–0:45

By the end of this lecture you'll be able to: open a PDF and loop over its pages with pypdf, label each page with enumerate starting at 1 and write all the text to a UTF-8 text file.

## Slide 3 · The big idea · 0:45–1:28

Here's the idea. We extract the text from a PDF document and save it into a text file, page by page, with a label for each page. The key points: the PDF reader opens the file and gives us a list of pages. Extract text reads the words on one page. Adding or empty string means a page with no text gives an empty string instead of none. And a with open block writes the file and closes it safely, even if something goes wrong.

## Slide 4 · Code walkthrough (1/3) · 1:28–1:50

Let's look at the code. First we install the pypdf library with pip. Then we import the PDF reader class from it. This one class is all we need to open a PDF file and read its pages.

## Slide 5 · Code walkthrough (2/3) · 1:50–2:30

Now the main function. It takes the PDF path and a text file name that defaults to output dot txt. The reader opens the PDF. We loop over the pages with enumerate, starting the count at one, and read each page's text, using an empty string if there is none. Each page gets a heading with its number. Then we write all the pages to the text file, joined by new lines, and return the page count.

## Slide 6 · Code walkthrough (3/3) · 2:30–2:52

Finally we call the function on a file named sample dot pdf, which you place next to the script. It returns the number of pages, and we print a message saying how many pages were extracted to output dot txt.

## Slide 7 · Run it: the output · 2:52–3:14

Now let's run it. Here's an example of what Python prints. The number of pages depends on your own sample dot pdf. The text itself isn't printed; open output dot txt to see each page under its own heading.

## Slide 8 · Tips and good habits · 3:14–3:48

A few project facts. This is a beginner project that uses pypdf, which you install with pip. You need your own PDF next to the script, and no internet. And a good habit: remember that scanned PDFs are pictures, not text, so extract text returns nothing for them. They need OCR, which means optical character recognition. Always handle empty pages so your program doesn't crash.

## Slide 9 · Remember this · 3:48–4:12

If you remember one thing from this lecture, make it this. Loop over the pages, use extract text or an empty string for each one, and write the results inside a with block. And scanned PDFs have no text layer, so they need OCR.

## Slide 10 · Lab time · 4:12–5:20

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Number the pages: The pages list stands in for a PDF. Use enumerate, starting at one, to print each page number with a dashed label, followed by its text on the same line. Exercise 2, Handle empty pages: Some pages return none, like a scanned page. Replace each none with an empty string using the or keyword. Then print the cleaned list, and how many pages are empty. Exercise 3, Save and read back: Inside a temporary directory, write the numbered pages from exercise one to output dot txt, one per line, using UTF eight. Read the file back, and print how many lines it has, and its last line. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 5:20–5:44

Great work. In this lecture you learned to open a PDF and loop over its pages with pypdf, label each page with enumerate starting at 1 and write all the text to a UTF-8 text file. Next up: Image Processing Tool. See you there.
