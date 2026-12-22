# Lecture 28: LangChain Question-Answering App

**Section 3: AI Projects**  ·  Video length 5:32  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 28: LangChain Question-Answering App. Large language models sometimes make things up. In this project we use LangChain to make a model answer only from facts we supply, and say I don't know when the answer is missing.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: write a prompt template with context and question, connect prompt, model and parser with the pipe and make the model answer only from the context.

## Slide 3 · The big idea · 0:42–1:28

Here's the idea. We build a LangChain chain that answers questions using only the context we give it. Three small steps are joined with the pipe operator: a prompt, a model and an output parser. The key points: a prompt template has blanks for the context and the question. The pipe operator chains the prompt, the model and the parser, so the output of one step is the input of the next. Temperature zero keeps the answers consistent. And telling the model it may say I don't know reduces made-up answers.

## Slide 4 · Code walkthrough (1/2) · 1:28–2:07

Let's look at the code. We install langchain and langchain openai, and set the API key. We import the chat model, the prompt template and the string output parser. The template tells the model to answer only from the context, or say I don't know, and it has two blanks: context and question. We create the model with temperature zero, then join the prompt, the model and the parser into one chain with the pipe operator.

## Slide 5 · Code walkthrough (2/2) · 2:07–2:38

Next, the context: one sentence of facts about a course. These are the only facts the model may use. We call chain dot invoke with a dictionary that fills both blanks, and ask how many quiz questions there are. Then we ask who created Java. That is not in the context, so the model should answer I don't know.

## Slide 6 · Run it: the output · 2:38–3:04

Now let's run it. This is example output, because it comes from a live model with an API key. The first answer, sixty quiz questions, comes straight from the context. The second question is not covered, so the model honestly says I don't know instead of guessing.

## Slide 7 · Tips and good habits · 3:04–3:35

A few project facts. You install langchain and langchain openai with pip, and you need an API key and internet. A good habit: build chains from small steps, the prompt, the model and the parser, joined with the pipe. Each step is easy to test and swap. And always give the model a way out, like I don't know.

## Slide 8 · Remember this · 3:35–3:59

If you remember one thing from this lecture, make it this. A LangChain chain joins small steps with the pipe: the prompt, the model and the parser. Give it the context, and tell it to say I don't know when the answer is missing.

## Slide 9 · Lab time · 3:59–5:09

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Fill a prompt template: Use the format method of the template string to fill in the context and the question, then print the finished prompt. Exercise 2, Chain steps with a pipe: Give the Step class an or method, so that the pipe operator returns a new step that runs the first step and then the second. Chain the strip, upper and exclaim steps, and invoke the chain on a sample string. Exercise 3, Answer only from context: Write a function called answer. It picks the context sentence that shares the most words longer than three letters with the question, or returns I don't know if none share any. Ask about the quiz, and about Java. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:09–5:32

Great work. In this lecture you learned to write a prompt template with context and question, connect prompt, model and parser with the pipe and make the model answer only from the context. Next up: RAG Document Question-Answering. See you there.
