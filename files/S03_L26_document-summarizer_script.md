# Lecture 26: AI Document Summarizer

**Section 3: AI Projects**  ·  Video length 5:18  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 26: AI Document Summarizer. Nobody has time to read every long report. In this project we let a model write a short, readable summary, and we learn the chunking pattern that every LLM developer uses.

## Slide 2 · What you'll learn · 0:22–0:41

By the end of this lecture you'll be able to: load a summarization model with pipeline, split long text into chunks with a generator and summarize each chunk and join the results.

## Slide 3 · The big idea · 0:41–1:25

Here's the idea. We turn a long document into a short, readable summary. A summarization model can only read so much text at once, so we split the document into chunks, summarize each chunk, and join the results. The key points: models have an input limit, so long text must be split. Chunk words uses yield to hand back one piece at a time. Max length and min length control the size of each summary. And joining the small summaries gives a summary of the whole text.

## Slide 4 · Code walkthrough (1/2) · 1:25–2:00

Let's look at the code. We install transformers and torch, and import pipeline. Then we load a summarization model called distilbart, which is trained to write short summaries. Next comes chunk words. It splits the text into words, then walks through them four hundred at a time. Each time, yield hands back one piece joined into a string, so we never build all the pieces at once.

## Slide 5 · Code walkthrough (2/2) · 2:00–2:35

Next, we open article dot txt and read the whole text. We make an empty list called parts. For each chunk, the summarizer writes a summary between twenty five and eighty tokens long, and do sample false keeps the result the same every run. We pull out the summary text and add it to the list. Finally, we join the small summaries with new lines and print them.

## Slide 6 · Run it: the output · 2:35–2:58

Now let's run it. This is example output, because it depends on the article you load and needs the model download. Notice the long article became two short, readable sentences. For a longer article, you would see one summary for each chunk.

## Slide 7 · Tips and good habits · 2:58–3:28

A few project facts. This project uses transformers and torch, installed with pip. The first run needs internet to download the model, and you need an article text file. A good habit: every model has an input limit, so chunking long documents is a key LLM pattern. Summarize each part, then join them or summarize them again.

## Slide 8 · Remember this · 3:28–3:49

If you remember one thing from this lecture, make it this. Models can only read so much at once. So split long text into chunks, summarize each chunk, and then join the pieces into one summary.

## Slide 9 · Lab time · 3:49–4:55

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Chunk with a generator: Write a generator called chunk words that yields pieces of at most size words. Print every chunk of the sample text, with a size of four. Exercise 2, Pick the key sentence: Write a function called best sentence. It counts the words longer than three letters across all sentences, scores each sentence by the counts of its words, and returns the top one. Print the key sentence of the article. Exercise 3, Summarize chunk by chunk: Split the sentences into chunks of two. Keep the best sentence of each chunk in a list called parts, then print the parts joined with a space. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 4:55–5:18

Great work. In this lecture you learned to load a summarization model with pipeline, split long text into chunks with a generator and summarize each chunk and join the results. Next up: AI Chatbot with an LLM API. See you there.
