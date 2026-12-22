# Lecture 93: The Command Pattern

**Section 12F: Design Patterns**  ·  Video length 4:03  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 93: The Command Pattern. What if an action could be saved, queued or undone later? The Command pattern turns each action into an object, which is how undo buttons work.

## Slide 2 · What you'll learn · 0:20–0:43

By the end of this lecture you'll be able to: explain how a command turns an action into an object, write command classes with execute and undo methods and keep a history list to undo the most recent action.

## Slide 3 · The big idea · 0:43–1:10

Command is a behavioral pattern that turns an action into an object, so it can be stored, queued or undone. Here are the key points. A command object wraps one action. execute() does it; undo() reverses it. Store commands in a history list. history.pop().undo() undoes the last.

## Slide 4 · Code walkthrough · 1:10–1:47

Let's look at the code. AddText is one action. It remembers the document and the text. Execute appends the text, and undo pops it off again. We start with an empty document and an empty history. For each word, we make a command, execute it, and save it in history. Printing shows both words. Then we pop the last command from history and call its undo, so World is removed.

## Slide 5 · Run it: the output · 1:47–2:06

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The first print shows both words in the list. After undo, only Hello is left.

## Slide 6 · Tips and good habits · 2:06–2:23

A quick tip: Use it for undo/redo, task queues and menu actions. And a good habit to build: Keep what you need to undo inside the command.

## Slide 7 · Remember this · 2:23–2:42

If you remember one thing from this lecture, make it this. Command is a behavioral pattern that turns an action into an object, so it can be stored, queued or undone.

## Slide 8 · Lab time · 2:42–3:37

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Run a command: Give Greet an execute() method that prints "Hello, <name>". Create Greet("Maya") and call execute on it. Exercise 2, Counter with undo: Write Increase(counter, n) whose execute adds n to counter["value"] and undo subtracts it. Run Increase by 5 and by 3, print the value, undo the last, print again. Exercise 3, Task queue: Store three Say commands in a queue list first, then run them all in order with execute(). Print how many ran at the end. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:37–4:03

Great work. In this lecture you learned to explain how a command turns an action into an object, write command classes with execute and undo methods and keep a history list to undo the most recent action. Next up: The Iterator Pattern. See you there.
