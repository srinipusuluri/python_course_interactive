# Lecture 20: Installing Packages with pip

**Section 09: Imports & Packages**  ·  Video length 3:58  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 20: Installing Packages with pip. Beyond the standard library sits a world of free packages. pip is the tool that installs them, and good habits keep each project's packages tidy.

## Slide 2 · What you'll learn · 0:20–0:41

By the end of this lecture you'll be able to: install a package with python -m pip install, check from Python whether a module can be found and look up package versions with importlib.metadata.

## Slide 3 · The big idea · 0:41–1:12

pip is Python's package installer. Use it in a terminal or notebook to install third-party packages, commonly with python -m pip install package-name. A virtual environment helps isolate project dependencies. Here are the key points. pip runs in a terminal, not in code. python -m pip install pandas. One virtual environment per project. List needs in requirements.txt.

## Slide 4 · Code walkthrough · 1:12–1:48

Let's look at the code. The comments show the terminal command, python dash m pip install pandas. That is a shell command, so it is not run as Python. In the Python part, we import the sys module. Then we print the Python version, taking only the first word of sys dot version. Last, we print a short reminder that pip installs packages into a Python environment.

## Slide 5 · Run it: the output · 1:48–2:08

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The version line shows your own Python, like 3.x.x. No package was installed by running this file.

## Slide 6 · Tips and good habits · 2:08–2:31

A quick tip: Package installation is a shell command, not ordinary Python syntax. This runner cannot install packages into your own computer. And a good habit to build: Use a virtual environment per project and record dependencies in requirements.txt.

## Slide 7 · Remember this · 2:31–2:44

If you remember one thing from this lecture, make it this. pip downloads and installs external Python packages.

## Slide 8 · Lab time · 2:44–3:34

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Version check: Import sys. Print the major Python version number, then print whether the version is at least 3.8. Exercise 2, Can Python find it?: Use find_spec to print each name followed by True if Python can find it, or False if not. Exercise 3, Safe version lookup: Write safe_version(name) returning the version, or "not installed" on PackageNotFoundError. Print it for not-a-real-pkg-xyz, then list the missing names in needed. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:34–3:58

Great work. In this lecture you learned to install a package with python -m pip install, check from Python whether a module can be found and look up package versions with importlib.metadata. Next up: Organising Code with Packages. See you there.
