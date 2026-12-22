# Lecture 8: Image Processing Tool

**Section 1: Python Projects**  ·  Video length 5:12  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:24

Welcome to lecture 8: Image Processing Tool. Every photo app resizes, crops and filters pictures. In this project we do the same with Pillow, Python's image library, in just a few lines, and you can run it without any photo of your own.

## Slide 2 · What you'll learn · 0:24–0:43

By the end of this lecture you'll be able to: create or open an image with Pillow, resize, crop, blur and grayscale a picture and save each edited version as a PNG file.

## Slide 3 · The big idea · 0:43–1:28

Here's the idea. We resize, crop and apply filters to an image. This example makes its own test picture, so you can run it right away, and you can swap in image open with your own photo later. The key points: image new makes a test picture, and image open loads a real one. Resize and crop change the size and the area we keep. Filter and the image ops module add effects like blur and grayscale. And each edit returns a new image, so the original stays unchanged.

## Slide 4 · Code walkthrough · 1:28–2:07

Let's look at the code. We import Image, ImageFilter and ImageOps from Pillow. Then we make a plain steel blue picture, four hundred by three hundred pixels. Next, a dictionary holds four edits of the same picture: resized to two hundred by one fifty, cropped to a box, blurred with a Gaussian blur, and turned gray. Finally a loop saves each version as a PNG named after its key, and prints its name and size.

## Slide 5 · Run it: the output · 2:07–2:33

Now let's run it. Here's what Python prints. Each line shows the edit and the picture size as width and height. Notice that resize and crop both make the picture smaller, while blur and grayscale keep the original size. Four PNG files are saved next to the script.

## Slide 6 · Tips and good habits · 2:33–3:06

A few project facts. This is a beginner project that uses Pillow, which you install with pip and import as PIL. It makes its own test picture, so you need no photo and no internet. And a good habit: chain your edits. Since each one returns a new image, you can crop, then resize, then blur, and build your own mini photo editor.

## Slide 7 · Remember this · 3:06–3:26

If you remember one thing from this lecture, make it this. Pillow edits never change the original picture. Resize, crop, filter and grayscale each return a new image. Chain them together, then save the result.

## Slide 8 · Lab time · 3:26–4:50

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Keep the aspect ratio: Write a function called fit width that returns the new width and height, keeping the same shape and rounding the height. Print it for a four hundred by three hundred picture at width two hundred, and for a full HD picture at width six forty. Exercise 2, Size of a crop box: A crop box has a left, top, right and bottom edge. Write a function called crop size that returns its width and height. Print it for two boxes, the one from the lesson and a one hundred pixel square. Exercise 3, Grayscale by hand: Pillow makes a gray value by mixing red, green and blue with weights of about thirty, fifty nine and eleven percent. Write a function called to gray that returns that value rounded to a whole number. Print it for steel blue, white and pure red. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:50–5:12

Great work. In this lecture you learned to create or open an image with Pillow, resize, crop, blur and grayscale a picture and save each edited version as a PNG file. Next up: Website Data Extractor. See you there.
