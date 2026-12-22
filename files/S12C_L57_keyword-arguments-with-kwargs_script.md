# Lecture 57: Keyword Arguments with **kwargs

**Section 12C: Advanced Programming Concepts**  ·  Video length 3:57  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 57: Keyword Arguments with **kwargs. Many functions take optional named settings, like a timeout or a color. Double star kwargs lets a function accept any of them and pass them along.

## Slide 2 · What you'll learn · 0:21–0:40

By the end of this lecture you'll be able to: collect extra keyword arguments with **kwargs, mix fixed parameters, *args and **kwargs in order and unpack a dictionary into keyword arguments.

## Slide 3 · The big idea · 0:40–1:06

**kwargs collects extra keyword arguments into a dictionary. It lets functions accept optional named settings and pass them on. Here are the key points. **kwargs gathers named extras into a dict. Order: def f(a, *args, **kwargs). f(**settings) unpacks a dictionary. Use kwargs for optional settings.

## Slide 4 · Code walkthrough · 1:06–1:44

Let's look at the code. build_profile takes a name, and double star details collects any other named values into a dictionary. It starts a profile with the name and updates it with those details, so age and city get added. connect takes a host and collects options. The settings dictionary is unpacked with a double star, so timeout and ssl arrive as keyword arguments and show up again as a dictionary.

## Slide 5 · Run it: the output · 1:44–2:04

Now let's run it. Here's what Python prints. Take a look at the output, and notice: age and city were added after name, in order. connect printed its options as a dict.

## Slide 6 · Tips and good habits · 2:04–2:23

A quick tip: Combine them as def f(a, *args, **kwargs) in this order. And a good habit to build: Inside the function, kwargs is a dict of the named values.

## Slide 7 · Remember this · 2:23–2:37

If you remember one thing from this lecture, make it this. **kwargs collects extra keyword arguments into a dictionary.

## Slide 8 · Lab time · 2:37–3:35

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Show settings: Write describe(**info) that prints each key and value as "key: value" on its own line. Call describe(color="red", size=10). Exercise 2, Order summary: Write order(item, qty=1, **extras). Print "<qty> x <item>", and if extras exist print Extras: then key=value pairs joined by commas. Call it for pizza with extras, then for tea. Exercise 3, All three kinds: Write show(title, *items, **opts) printing title, a colon, the items joined by opts sep (default ", ") and opts end (default ""). Call it plainly, then with **options. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:35–3:57

Great work. In this lecture you learned to collect extra keyword arguments with **kwargs, mix fixed parameters, *args and **kwargs in order and unpack a dictionary into keyword arguments. Next up: Unpacking Values. See you there.
