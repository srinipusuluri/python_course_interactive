# Lecture 12: File Modes: Read, Write, Append

**Section 08: Files & Errors**  ·  Video length 4:11  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 12: File Modes: Read, Write, Append. Opening a file the wrong way can wipe out its contents. File modes tell Python exactly whether to read, replace, add to or create a file.

## Slide 2 · What you'll learn · 0:21–0:44

By the end of this lecture you'll be able to: choose between the r, w, a and x file modes, add new lines to a file without losing old ones and avoid wiping data by accident with w mode.

## Slide 3 · The big idea · 0:44–1:21

The mode controls what happens when a file is opened. Common modes: r reads, w writes and replaces existing content, a appends, x creates a new file and fails if it exists. Add b for binary or t for text. Here are the key points. r reads, w writes and replaces. a appends to the end. x creates and fails if it exists. Add b for binary, t for text.

## Slide 4 · Code walkthrough · 1:21–1:53

Let's look at the code. First we open mode demo dot txt with w, which writes First line and replaces anything that was there. Next we open it with a, for append, and add a second line at the end. Finally we open it with r and print everything. Both lines appear, because append kept the old content.

## Slide 5 · Run it: the output · 1:53–2:13

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Both lines printed in the order we wrote them. Append mode kept First line in place.

## Slide 6 · Tips and good habits · 2:13–2:31

A quick tip: Be careful with w: it truncates an existing file. And a good habit to build: Use a for adding content without deleting what is already there.

## Slide 7 · Remember this · 2:31–2:46

If you remember one thing from this lecture, make it this. File modes specify how a program will use a file.

## Slide 8 · Lab time · 2:46–3:44

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, w replaces: Write old into path with w, then write new into path with w again. Read the file and print it. Exercise 2, Append a log: Use a loop to append the lines step 1, step 2 and step 3 to path with mode a. Then read the file and print how many lines it has. Exercise 3, Exclusive create: Create path with mode x and write data. Then try mode x again, catch FileExistsError and print File already exists. Finally print the file's text. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:44–4:11

Great work. In this lecture you learned to choose between the r, w, a and x file modes, add new lines to a file without losing old ones and avoid wiping data by accident with w mode. Next up: Handling Errors with try and except. See you there.
