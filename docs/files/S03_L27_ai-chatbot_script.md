# Lecture 27: AI Chatbot with an LLM API

**Section 3: AI Projects**  ·  Video length 5:32  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:23

Welcome to lecture 27: AI Chatbot with an LLM API. Chatbots are the most popular way people use AI today. In this project we build one in about twenty lines, and learn the trick that lets it remember what you said earlier.

## Slide 2 · What you'll learn · 0:23–0:42

By the end of this lecture you'll be able to: connect to an LLM with the OpenAI client, keep a conversation history with roles and build a chat loop that stops on quit.

## Slide 3 · The big idea · 0:42–1:23

Here's the idea. We build a chatbot that talks to a large language model through an API. The trick is that the model does not remember anything by itself, so we send the whole conversation every time. The key points: the system message sets how the bot behaves. Each message has a role: system, user or assistant. Sending the whole history lets the bot remember earlier messages. And the API key lives in an environment variable, never in the code.

## Slide 4 · Code walkthrough (1/2) · 1:23–1:57

Let's look at the code. You install openai and set your API key as an environment variable. We import the OpenAI class, choose a model name, and create a client, which reads the key automatically. The history list starts with one system message that tells the bot to be a friendly Python tutor with short answers. Then we print how to stop the chat.

## Slide 5 · Code walkthrough (2/2) · 1:57–2:34

Next, the chat loop. While true, we ask the user for a message and strip extra spaces. If they type quit or exit, we break out of the loop. Otherwise, we add their message to the history with the user role, then send the whole history to the chat completions API. We pull the reply text out of the response, save it in the history as the assistant, and print it.

## Slide 6 · Run it: the output · 2:34–3:00

Now let's run it. This is an example session, because the answers come from a live model and need an API key and internet. You type a question after You, and the bot answers after Bot. Notice the answer is short, because the system message asked for that.

## Slide 7 · Tips and good habits · 3:00–3:31

A few project facts. You install the openai library with pip, and you need an API key and an internet connection. A good habit: keep your key in an environment variable. Never put it in your code or upload it to GitHub. And long chats send more tokens each time, so trim old messages when the history grows.

## Slide 8 · Remember this · 3:31–3:54

If you remember one thing from this lecture, make it this. A language model does not remember on its own. Keep a history list of messages, each with a role and content, and send all of it every time you ask.

## Slide 9 · Lab time · 3:54–5:10

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Build the history: Start the history with the system message. Add a user message and an assistant reply, each as a dictionary with a role and content. Print the number of messages, then each one as its role and content. Exercise 2, A rule-based reply: Write a function called reply that returns the answer whose keyword appears in the text, or a polite fallback. Loop over the scripted messages, stop at quit, and print a You line and a Bot line for each. Exercise 3, Remember the user's name: Write a function called remember name that searches earlier user messages for the words my name is, and returns the name in title case, or none. Test it on the full chat, and on just its first message. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:10–5:32

Great work. In this lecture you learned to connect to an LLM with the OpenAI client, keep a conversation history with roles and build a chat loop that stops on quit. Next up: LangChain Question-Answering App. See you there.
