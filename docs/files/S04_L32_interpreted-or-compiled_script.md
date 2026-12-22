# Lecture 32: Interpreted or Compiled?

**Section 4: Interview Q&A: Basics**  ·  Video length 4:54  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 32: Interpreted or Compiled?. This question shows up in almost every Python interview, and the best answer is not a simple yes or no. Let's learn how to explain it clearly.

## Slide 2 · What you'll learn · 0:20–0:39

By the end of this lecture you'll be able to: explain how Python compiles source to bytecode, describe how the virtual machine runs bytecode and show dynamic typing with a short example.

## Slide 3 · The big idea · 0:39–1:22

Here's the interview question: is Python an interpreted or a compiled language? The answer is both, in a sense. Python first compiles your source code into bytecode. Then the Python virtual machine interprets that bytecode, one instruction at a time. Python is also dynamically typed. The key points: source code is compiled into bytecode first. The virtual machine interprets the bytecode. Bytecode is cached in pyc files inside the pycache folder. And with dynamic typing, the value has a type, not the variable name.

## Slide 4 · Code walkthrough · 1:22–2:02

Let's look at the code. First, x is set to ten, and we print the name of its type, which is int. Then we point the same name x at the text ten, and the type becomes str. That is dynamic typing. Next, the built in compile function turns the source text one plus two into a code object, which holds bytecode. We print its type name, code, and then eval runs that bytecode and gives three.

## Slide 5 · Run it: the output · 2:02–2:26

Now let's run it. Here's what Python prints. First int, then str, because the same name now points to a different kind of value. Then code three. The compile step made a code object full of bytecode, and eval ran it to get three.

## Slide 6 · Tips and good habits · 2:26–2:54

A likely follow up is: what are pyc files? They are cached bytecode that Python saves in the pycache folder, so modules load faster next time. And if you need to say it in one line: Python compiles source code to bytecode, then the virtual machine interprets it, with dynamic typing.

## Slide 7 · Remember this · 2:54–3:16

If you remember one thing from this lecture, make it this. Python is both. It compiles your source code to bytecode, and then the Python virtual machine interprets that bytecode. And types belong to values, not to variable names.

## Slide 8 · Lab time · 3:16–4:32

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Watch the type change: Set x to three point five and print the name of its type. Then set x to a list of one and two, and print the type name again. Predict both answers before you run it. Exercise 2, Compile, then run: Use the compile function in eval mode to turn the text ten times four into a code object. Print the type name of the result, and the value that eval gives back. Exercise 3, Where .pyc files go: Use importlib dot util dot cache from source on the file name demo dot py to get the path of its cached bytecode. The exact name depends on your Python version, so print only whether it starts with the pycache folder and ends with dot pyc. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:32–4:54

Great work. In this lecture you learned to explain how Python compiles source to bytecode, describe how the virtual machine runs bytecode and show dynamic typing with a short example. Next up: List vs Tuple. See you there.
