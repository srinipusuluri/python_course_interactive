# Lecture 82: Dependency Injection

**Section 12E: Advanced Execution & Architecture**  ·  Video length 4:06  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 82: Dependency Injection. A class that builds its own helpers is hard to change and hard to test. Dependency injection hands those helpers in from outside, so swapping them is easy.

## Slide 2 · What you'll learn · 0:21–0:43

By the end of this lecture you'll be able to: pass dependencies into a class through __init__, swap a real dependency for a fake one in tests and explain why injected code is easier to change.

## Slide 3 · The big idea · 0:43–1:17

Dependency injection means giving a class the objects it needs instead of creating them inside. It makes code flexible and easy to test, because you can pass in a fake version. Here are the key points. Hand helpers in, do not build them inside. self.sender = sender stores the helper. Any object with the right method works. Fakes make testing quick and safe.

## Slide 4 · Code walkthrough · 1:17–1:53

Let's look at the code. EmailSender and FakeSender both have a send method. OrderService does not create a sender itself. Instead, its init method receives one and stores it. place order simply asks that sender to send the confirmation. We create one service with the real EmailSender and another with the FakeSender. The service code is the same, but the output changes with the sender we inject.

## Slide 5 · Run it: the output · 1:53–2:12

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Same service code gave two different lines. The fake sender's line starts with [test].

## Slide 6 · Tips and good habits · 2:12–2:29

A quick tip: Pass collaborators into __init__ rather than creating them in the class. And a good habit to build: Inject the dependency; do not hard-code it.

## Slide 7 · Remember this · 2:29–2:46

If you remember one thing from this lecture, make it this. Dependency injection means giving a class the objects it needs instead of creating them inside.

## Slide 8 · Lab time · 2:46–3:41

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Inject a greeter: Write a Welcome class that takes a greeter in __init__ and has run(name) returning greeter.greet(name). Print run("Ana") with each greeter. Exercise 2, A fake for testing: Write UserService(db) with name_of(user_id) returning the user's name in capitals, and a FakeDatabase that returns "ana". Print name_of(1), then the error from RealDatabase. Exercise 3, A default dependency: Write Greeter(clock=None) that uses SystemClock() when no clock is given. greeting() returns "Good morning" before hour 12, else "Good evening". Test it both ways. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:41–4:06

Great work. In this lecture you learned to pass dependencies into a class through __init__, swap a real dependency for a fake one in tests and explain why injected code is easier to change. Next up: Memory Management in Python. See you there.
