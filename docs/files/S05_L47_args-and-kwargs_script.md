# Lecture 47: Args and Kwargs

**Section 5: Interview Q&A: Intermediate**  ·  Video length 5:11  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 47: Args and Kwargs. Star args and double star kwargs appear in decorators, wrappers and library code everywhere, so you need to read and explain them with confidence.

## Slide 2 · What you'll learn · 0:18–0:37

By the end of this lecture you'll be able to: collect extra positional arguments with args, collect extra keyword arguments with kwargs and unpack a list or dict into a function call.

## Slide 3 · The big idea · 0:37–1:29

Here's the interview question: What are star args and double star kwargs? The answer: star args collects extra positional arguments into a tuple, and double star kwargs collects extra keyword arguments into a dictionary. They let a function accept a flexible number of arguments, and forward them to another function. At a call site, one star and two stars unpack a list or a dictionary into arguments. The key points: args is a tuple of extras. Kwargs is a dictionary of named extras. Together they let a wrapper forward any call. And at a call, the stars unpack a list or a dictionary.

## Slide 4 · Code walkthrough · 1:29–2:09

Let's look at the code. Log call takes a function, then star args and double star kwargs. It prints the function's name with the arguments it received, then calls the function, unpacking them again. Area multiplies width by height, and height defaults to one. We log a call to area with three and a height of four. Then we unpack a list of five and two into area, and finally a dictionary with width six and height two.

## Slide 5 · Run it: the output · 2:09–2:33

Now let's run it. Here's what Python prints. First the log line, showing args as a tuple holding three, and kwargs as a dictionary with height four. Then twelve, the area. Then ten from the unpacked list, and twelve from the unpacked dictionary.

## Slide 6 · Tips and good habits · 2:33–3:03

A likely follow-up is the required order: normal parameters, then star args, then keyword only parameters, then double star kwargs. And the names are only a convention, because the stars do the work. To say it in one line: args is a tuple of extra positional values, and kwargs is a dictionary of extra named values.

## Slide 7 · Remember this · 3:03–3:25

If you remember one thing from this lecture, make it this. Star args collects extra positional arguments into a tuple. Double star kwargs collects extra keyword arguments into a dictionary. And at a call, the stars unpack them again.

## Slide 8 · Lab time · 3:25–4:48

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Add any amount: Write a function called total that takes star nums and returns the sum of any number of arguments. Print total with no arguments, with one and two, and with one to four, all on one line. Exercise 2, Inspect the extras: Write a function called show that takes star args and double star kwargs. It prints the type name of args and args itself, then the type name of kwargs and kwargs itself. Call it with one, two, and color set to red. Exercise 3, Unpack into a call: Given a point list of three and four, and an options dictionary with sep set to a dash, call print with the point unpacked by one star and the options unpacked by two stars. Then print the point list as it is. Predict first: how do the stars change the output? Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:48–5:11

Great work. In this lecture you learned to collect extra positional arguments with args, collect extra keyword arguments with kwargs and unpack a list or dict into a function call. Next up: Context Managers and the With Statement. See you there.
