# Lecture 30: PDF AI Chatbot with Streamlit

**Section 3: AI Projects**  ·  Video length 6:11  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:24

Welcome to lecture 30: PDF AI Chatbot with Streamlit. A script in the terminal is great for you, but other people want a web page. In this project Streamlit turns our PDF question answering into a real chat app in one Python file.

## Slide 2 · What you'll learn · 0:24–0:45

By the end of this lecture you'll be able to: build a web page with Streamlit upload and chat, index PDF pages once and keep them in session state and show source page numbers under every answer.

## Slide 3 · The big idea · 0:45–1:26

Here's the idea. We turn the RAG pattern into a real web app. With Streamlit, you upload a PDF, type a question in a chat box, and get an answer with the source pages underneath. The key points: Streamlit turns a Python script into a web app. Session state keeps the search index between clicks, so we build it only once. Each piece of text remembers its page number. And a caption under each answer shows which pages it used.

## Slide 4 · Code walkthrough (1/3) · 1:26–2:01

Let's look at the code. The comments list what to install, and say to save the file as app dot py and start it with streamlit run. We import streamlit as st, the PDF reader, the text splitter, FAISS and the OpenAI models. Then st dot title puts a heading on the page, and st dot file uploader adds an upload button that accepts PDF files only.

## Slide 5 · Code walkthrough (2/3) · 2:01–2:38

Next, we build the search index, but only once. If a file is uploaded and there is no store in session state yet, we read the PDF. For each page, numbered from one, the splitter cuts the text into pieces, and we save each piece with its page number. Then FAISS from texts embeds all the pieces, and we keep the store in session state, so it survives the next click.

## Slide 6 · Code walkthrough (3/3) · 2:38–3:12

Finally, the chat. St dot chat input puts a chat box at the bottom of the page. When there is a question and a store, we search for the three most similar pieces, join them into a context, and ask the model to answer from that context only. Then we show the question and the answer as chat messages, with a caption listing the source pages.

## Slide 7 · Run it: the output · 3:12–3:37

Now let's run it. This time Python does not print text. Instead, a browser tab opens at localhost, port eighty five oh one, with an upload box and a chat input. Ask a question, and under each answer you'll see a caption with the source pages.

## Slide 8 · Tips and good habits · 3:37–4:08

A few project facts. You need streamlit, the langchain packages, faiss and pypdf, plus an API key or a local model. A good habit: save the code as app dot py and start it with streamlit run, not with python. And because Streamlit reruns the whole script on every click, keep slow work like the index in session state.

## Slide 9 · Remember this · 4:08–4:30

If you remember one thing from this lecture, make it this. Streamlit reruns your script on every click. So keep slow results, like the search index, in session state, and always show the source pages under each answer.

## Slide 10 · Lab time · 4:30–5:46

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Pieces with page numbers: Split each page into sentences. Store each piece in the texts list and its page number in the metas list, counting pages from one. Print how many pieces there are, then each page number with its piece. Exercise 2, Search the pieces: Write a function called search that returns the positions of the k pieces sharing the most words with the question. Print the page and the text of each hit for the question, is Python used for AI. Exercise 3, Build once, cite pages: Use a dictionary called session state, so that get store builds the index only once and prints its building message only once. Call it three times, print the number of pieces, then a caption with the source pages. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 5:46–6:11

Great work. In this lecture you learned to build a web page with Streamlit upload and chat, index PDF pages once and keep them in session state and show source page numbers under every answer. Next up: Simple AI Agent with Tools. See you there.
