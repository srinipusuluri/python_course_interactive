# Lecture 2: QR Code Generator

**Section 1: Python Projects**  ·  Video length 5:40  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:27

Welcome to lecture 2: QR Code Generator. In this project we turn any link or piece of text into a QR code image that people can scan with their phone. It's a small program, but it shows how a few lines of Python can produce a real, useful file.

## Slide 2 · What you'll learn · 0:27–0:48

By the end of this lecture you'll be able to: create a QR code image with the qrcode library, wrap the steps in a reusable function and save the result as a PNG file you can share.

## Slide 3 · The big idea · 0:48–1:35

Here's the idea. We take any text, usually a web link, and turn it into a QR code image that you can print or share. The program wraps all the steps in one function, so you can reuse it for any text. The key points: the QR code object sets the size, the box size and the border. The add data method stores the link or text we want to encode. The make image method draws black squares on a white background. And the save method writes the picture to a PNG file.

## Slide 4 · Code walkthrough (1/2) · 1:35–2:15

Let's look at the code. First we install and import the qrcode library. Our function, make qr, takes the text and a file name that defaults to qr dot png. It creates a QR code object; version none lets the library pick the size for us. Then add data stores the text, and make with fit set to true builds the pattern. We draw it as black on white, save the image, and return the file name.

## Slide 5 · Code walkthrough (2/2) · 2:15–2:44

Now we use the function. We store the link we want people to scan, pass it to make qr, and print the file name that comes back. The last part is for notebooks like Jupyter or Colab: it imports the display tools from IPython and shows the saved QR image right below the cell.

## Slide 6 · Run it: the output · 2:44–3:11

Now let's run it. Here's what Python prints. It reports the file name, qr dot png. The real result is the image itself, so open that file, or look below the cell in a notebook, and scan it with your phone camera to check that it opens the link.

## Slide 7 · Tips and good habits · 3:11–3:43

A few project facts. This is a beginner project. It needs two libraries, qrcode and Pillow, which you install with pip. The output is a PNG image, and no internet or API key is needed. And a good habit: once it works, add parameters to the function, for example for the colors or the size, so one function covers many uses.

## Slide 8 · Remember this · 3:43–4:08

If you remember one thing from this lecture, make it this. A QR code is just your text drawn as a pattern of squares. Wrap the steps in a function with sensible defaults, and you can make a code for any link in one line.

## Slide 9 · Lab time · 4:08–5:17

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Text to bits: A QR code stores text as bits. For each character in the word Hi, print the character and its eight bit binary code, using format with the ord of the character. Exercise 2, Draw a grid: The grid holds one for a black square and zero for a white square. Print each row as text, using a hash sign for one and a dot for zero. Exercise 3, Add a quiet border: QR codes need a white border around them. Write a function called add border that returns a new grid, padded with zeros on every side. Print its width and height, then draw it with a border of one. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:17–5:40

Great work. In this lecture you learned to create a QR code image with the qrcode library, wrap the steps in a reusable function and save the result as a PNG file you can share. Next up: Password Generator. See you there.
