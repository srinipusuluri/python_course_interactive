# Lecture 29: RAG Document Question-Answering

**Section 3: AI Projects**  ·  Video length 5:55  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 29: RAG Document Question-Answering. RAG is how companies let AI answer questions about their own documents. In this project we build the full pipeline, from a PDF to an answer with page references you can check.

## Slide 2 · What you'll learn · 0:22–0:42

By the end of this lecture you'll be able to: load and split a PDF into overlapping chunks, embed chunks and retrieve the most relevant ones and answer from retrieved text and show source pages.

## Slide 3 · The big idea · 0:42–1:22

Here's the idea. Retrieval augmented generation, or RAG, lets a model answer questions about your own document. Instead of sending the whole PDF, we find the few chunks that matter and let the model answer from them. The key points: the steps are load, split, embed, store, retrieve and answer. Overlap keeps ideas that cross a chunk boundary together. FAISS finds the chunks closest in meaning to the question. And showing the source pages lets readers check every answer.

## Slide 4 · Code walkthrough (1/3) · 1:22–2:01

Let's look at the code. The comment lists what to install. We import a PDF loader, a text splitter, the FAISS vector store, and OpenAI embeddings and chat. Step one loads document dot pdf, one item per page. Step two splits the pages into chunks of eight hundred characters, with one hundred characters of overlap. Step three embeds the chunks and stores them in FAISS. Step four makes a retriever that returns the top three chunks.

## Slide 5 · Code walkthrough (2/3) · 2:01–2:35

Next, we create the chat model with temperature zero. The ask function takes a question. The retriever finds the three most relevant chunks, and we join their text into one context block. We ask the model to answer using only that context. Then we collect the page numbers of those chunks, adding one because they start at zero, and return the answer together with the pages.

## Slide 6 · Code walkthrough (3/3) · 2:35–3:01

Finally, we ask one question: what is the main conclusion of the document? We print the answer, and then we print the source pages. That way the reader can open those exact pages and check the answer for themselves, which is what makes people trust a RAG app.

## Slide 7 · Run it: the output · 3:01–3:26

Now let's run it. This is example output, because it depends on your PDF and needs API keys. The answer is one clear sentence, and under it we see the source pages, four and seven. That is what makes a RAG answer easy to check.

## Slide 8 · Tips and good habits · 3:26–3:54

A few project facts. This project needs the langchain packages, faiss and pypdf, plus API keys for embeddings and the model, or compatible local models. A good habit: remember the steps, load, split, embed, store, retrieve and answer. Always show the source pages, and tell the model to use only the retrieved context.

## Slide 9 · Remember this · 3:54–4:15

If you remember one thing from this lecture, make it this. RAG answers from your own documents. Split them into chunks, retrieve the most relevant chunks for each question, answer from them, and always show the sources.

## Slide 10 · Lab time · 4:15–5:31

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Split with overlap: Write a function called split words that returns chunks of size words, where each chunk repeats the last overlap words of the chunk before. Print the chunks of the sample text, with a size of four and an overlap of one. Exercise 2, Cosine similarity of words: Write a function called cosine that uses word counts. It divides the dot product of the two counts by the product of their lengths. Compare the question with two chunks, and print each score rounded to three places. Exercise 3, Retrieve and cite pages: The docs list holds pairs of a page number and its text. Rank them by cosine similarity with the question, keep the top two, print their text, and then print the sorted source page numbers. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 5:31–5:55

Great work. In this lecture you learned to load and split a PDF into overlapping chunks, embed chunks and retrieve the most relevant ones and answer from retrieved text and show source pages. Next up: PDF AI Chatbot with Streamlit. See you there.
