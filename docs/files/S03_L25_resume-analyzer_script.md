# Lecture 25: Resume Analyzer

**Section 3: AI Projects**  ·  Video length 5:36  ·  11 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:18

Welcome to lecture 25: Resume Analyzer. Recruiters skim hundreds of resumes. In this project we teach Python to read a resume and turn it into clean, structured data in seconds.

## Slide 2 · What you'll learn · 0:18–0:38

By the end of this lecture you'll be able to: read the text from a PDF with pypdf, find emails, years and education with regex and build a JSON summary of skills and organizations.

## Slide 3 · The big idea · 0:38–1:16

Here's the idea. We read a resume PDF and pull out the important facts: the email, years of experience, skills, education and organizations. Then we print them as clean, structured JSON. The key points: pypdf reads the text from every page of the PDF. Regular expressions find patterns like email addresses and years. A set of skills is matched against the lowercased text. And spaCy's named entities pick out the names of organizations.

## Slide 4 · Code walkthrough (1/3) · 1:16–1:46

Let's look at the code. The comments show the setup: install pypdf and spacy, then download spacy's small English model. We import json to print the result, re for regular expressions, spacy, and PdfReader from pypdf. SKILLS is a set of the skills we want to find. Then spacy dot load loads the small English language model.

## Slide 5 · Code walkthrough (2/3) · 1:46–2:18

Next, we open resume dot pdf with PdfReader and join the text of every page into one string. Then spacy reads that text into a document. Now the regular expressions: one finds an email address, one finds a number followed by the word years, and a list comprehension keeps every line that mentions a university, college, bachelor, master or tech degree.

## Slide 6 · Code walkthrough (3/3) · 2:18–2:51

Finally, we put everything into one dictionary. The email and the years are used only if they were found, otherwise they are none. Skills keeps each skill from our set that appears in the lowercased text, sorted. Education keeps the first three lines, and organizations keeps up to five names that spacy labeled as organizations. Json dumps with an indent prints it neatly.

## Slide 7 · Run it: the output · 2:51–3:16

Now let's run it. This is example output, because it depends on your resume PDF. Notice the result is clean JSON: an email, five years of experience, two skills, one education line and one organization. A field that is not found would simply show null.

## Slide 8 · Tips and good habits · 3:16–3:45

A few project facts. This is a beginner AI project. You install pypdf and spacy with pip, download spacy's small English model, and provide a resume PDF. A good habit: grow the skills set for your own field, and match in lowercase. And check that a regex match is not none before you use it.

## Slide 9 · Remember this · 3:45–4:07

If you remember one thing from this lecture, make it this. Combine simple tools. Pypdf reads the text, regular expressions catch patterns, a skills set finds keywords, and spacy spots names. Together they turn a resume into clean JSON.

## Slide 10 · Lab time · 4:07–5:14

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Find the email and years: Use re dot search on the resume text to find the email address, and the number that comes before the word years. Print the email, and the years as a whole number. Exercise 2, Match the skills: Keep each skill from the skills set that appears in the resume text, comparing in lowercase. Print the matches as a sorted list. Exercise 3, Build the JSON summary: Find the lines of the resume that mention a university or a college. Put the email, years of experience, skills and education into one dictionary, and print it with json dot dumps and an indent of two. Pause the video, try all three, then check your answers against the solution file.

## Slide 11 · Recap · 5:14–5:36

Great work. In this lecture you learned to read the text from a PDF with pypdf, find emails, years and education with regex and build a JSON summary of skills and organizations. Next up: AI Document Summarizer. See you there.
