# Lecture 74: Creating Your Own Modules and Packages

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:10  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 74: Creating Your Own Modules and Packages. As projects grow, one file is not enough. Modules and packages let you split your code into tidy, reusable pieces that you can import anywhere.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: explain the difference between a module and a package, build a package folder with an __init__.py file and import functions from your own package by name.

## Slide 3 · The big idea · 0:43–1:15

A module is a .py file; a package is a folder with modules (and usually __init__.py). This example creates a tiny package on the fly, then imports from it. Here are the key points. A module is a single .py file. A package is a folder of modules. __init__.py marks a folder as a package. from pkg.mod import func.

## Slide 4 · Code walkthrough · 1:15–1:57

Let's look at the code. We make a temporary folder and, inside it, a folder called shop. An empty init file marks shop as a package. Then we write a prices module with a with tax function. Adding the folder to sys path lets Python find the package, and invalidate caches makes sure the new files are noticed. Now we import with tax from shop dot prices, just like any library, call it, and print the module it came from.

## Slide 5 · Run it: the output · 1:57–2:15

Now let's run it. Here's what Python prints. Take a look at the output, and notice: with_tax(100) added 8 percent and gave 108.0. __module__ shows the full name shop.prices.

## Slide 6 · Tips and good habits · 2:15–2:35

A quick tip: In real projects, keep modules in your project folder and import them by name. And a good habit to build: Put reusable code in modules, then import it where needed.

## Slide 7 · Remember this · 2:35–2:52

If you remember one thing from this lecture, make it this. A module is a .py file; a package is a folder with modules (and usually __init__.py).

## Slide 8 · Lab time · 2:52–3:46

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Write a module: In a TemporaryDirectory, save code as greetings.py, add the folder to sys.path, import greetings and print greetings.greet("Ana"). Exercise 2, Package with __init__: Build a mathkit package: ops.py defines double(n), and __init__.py runs from .ops import double. Then run from mathkit import double and print double(21) and double.__module__. Exercise 3, Imported or run directly: Save code as tools.py in a temporary folder. Import it and print tools.VERSION and tools.__name__. Then run the file with runpy.run_path(path, run_name="__main__"). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:46–4:10

Great work. In this lecture you learned to explain the difference between a module and a package, build a package folder with an __init__.py file and import functions from your own package by name. Next up: Multithreading with ThreadPoolExecutor. See you there.
