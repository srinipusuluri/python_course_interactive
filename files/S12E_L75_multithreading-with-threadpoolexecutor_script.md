# Lecture 75: Multithreading with ThreadPoolExecutor

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:13  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 75: Multithreading with ThreadPoolExecutor. Many programs spend most of their time waiting on downloads, files or databases. Threads let those waits overlap, so the whole job finishes sooner.

## Slide 2 · What you'll learn · 0:19–0:39

By the end of this lecture you'll be able to: run tasks in parallel threads with ThreadPoolExecutor, protect shared data with a threading Lock and collect thread results in a reliable order.

## Slide 3 · The big idea · 0:39–1:09

Threads let several tasks make progress at once, which is ideal for waiting on I/O such as downloads. Use a Lock to protect shared data. Here are the key points. Threads suit work that waits on I/O. pool.map returns results in input order. Wrap shared changes in with lock:. Threads share the same memory.

## Slide 4 · Code walkthrough · 1:09–1:52

Let's look at the code. We create a Lock and an empty downloaded list that all threads share. The fetch function pretends to download a page. It adds the page number to the list inside a with lock block, so two threads never change it at the same moment. A ThreadPoolExecutor with three workers maps fetch over pages one to three. If threads are not available, a plain loop does the same work. Finally we print the results and the sorted list.

## Slide 5 · Run it: the output · 1:52–2:13

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Results came back in page order 1, 2, 3. All three pages were added to the shared list.

## Slide 6 · Tips and good habits · 2:13–2:37

A quick tip: Browser Python (Pyodide) cannot start threads, so this lesson falls back to a normal loop there; run it locally to see real threads. And a good habit to build: Threads share memory, so protect shared values with a Lock.

## Slide 7 · Remember this · 2:37–2:55

If you remember one thing from this lecture, make it this. Threads let several tasks make progress at once, which is ideal for waiting on I/O such as downloads.

## Slide 8 · Lab time · 2:55–3:50

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Start and join threads: Start three threading.Thread objects. Thread i stores i * 10 in results[i]. Join all three threads, then print results. Exercise 2, Thread pool map: Use ThreadPoolExecutor(max_workers=3) and pool.map to get the length of each word. Print the list of lengths and then their sum. Exercise 3, Safe counter with Lock: Write add(n) that adds 1 to counter n times, holding the lock for each change. Run 4 threads that each add 1000, join them, then print counter. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:50–4:13

Great work. In this lecture you learned to run tasks in parallel threads with ThreadPoolExecutor, protect shared data with a threading Lock and collect thread results in a reliable order. Next up: Multiprocessing with Pool. See you there.
