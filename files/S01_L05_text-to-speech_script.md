# Lecture 5: Text-to-Speech Converter

**Section 1: Python Projects**  ·  Video length 4:53  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 5: Text-to-Speech Converter. In this project we make Python talk. With just a few lines we turn a sentence into spoken audio and save it as an MP3 file you can play anywhere.

## Slide 2 · What you'll learn · 0:21–0:41

By the end of this lecture you'll be able to: convert text to speech with the gTTS library, choose the language and speed of the voice and save the spoken audio as an MP3 file.

## Slide 3 · The big idea · 0:41–1:21

Here's the idea. We convert written text into spoken audio and save it as an MP3 file. The program uses the gTTS library, which stands for Google Text to Speech. The key points: gTTS sends the text to Google's speech service and gets audio back. The lang setting picks the language, and the slow setting picks the speed. The save method writes the audio to an MP3 file. And because the work happens online, you need an internet connection.

## Slide 4 · Code walkthrough · 1:21–1:58

Let's look at the code. First we install gTTS with pip, and import the gTTS class. We store the sentence we want read aloud in a variable called text. Then we create a gTTS object with that text, the language set to English, and slow set to false, so it speaks at normal speed. The save method writes the sound to hello dot mp3, and we print a message to confirm it.

## Slide 5 · Run it: the output · 1:58–2:20

Now let's run it. Here's what Python prints. It only confirms that hello dot mp3 was saved. Python itself doesn't play the sound, so open the file in any audio player to listen. Remember this step needs an internet connection.

## Slide 6 · Tips and good habits · 2:20–2:51

A few project facts. This is a beginner project that uses one library, gTTS, which you install with pip. It saves an MP3 file. It needs an internet connection, but no API key. And a good habit: change the language setting to try Spanish or Hindi. Since your text goes online, never send private information to a speech service.

## Slide 7 · Remember this · 2:51–3:15

If you remember one thing from this lecture, make it this. gTTS turns text into an MP3 in three steps: create the object with the text and the language, call save, and play the file. It needs internet, because the speech is made online.

## Slide 8 · Lab time · 3:15–4:30

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Make a file name: Turn the sentence into a safe file name. Lowercase it, keep only letters, digits and spaces, replace the spaces with dashes, and add dot mp3 at the end. Print the result. Exercise 2, Estimate speaking time: People speak about one hundred fifty words per minute. Write a function called speak seconds that returns the speaking time in seconds, rounded to one place. Print it for the sentence, and for a three hundred word text. Exercise 3, Split into chunks: Speech services limit how much text you can send at once. Write a function called chunks that splits the text into pieces no longer than the limit, without cutting any word. Print each chunk of the story, with a limit of twenty. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 4:30–4:53

Great work. In this lecture you learned to convert text to speech with the gTTS library, choose the language and speed of the voice and save the spoken audio as an MP3 file. Next up: Weather Information App. See you there.
