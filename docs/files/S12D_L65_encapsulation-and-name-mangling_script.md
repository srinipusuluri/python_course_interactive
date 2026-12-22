# Lecture 65: Encapsulation and Name Mangling

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 3:58  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 65: Encapsulation and Name Mangling. Objects should guard their own data. Python uses underscores to mark private parts, and a double underscore adds name mangling to stop accidental changes.

## Slide 2 · What you'll learn · 0:20–0:40

By the end of this lecture you'll be able to: mark internal attributes with a single underscore, explain how double underscore name mangling works and protect data behind methods that validate changes.

## Slide 3 · The big idea · 0:40–1:08

Encapsulation protects an object's data. A single underscore marks something internal; a double underscore triggers name mangling to make accidental access harder. Here are the key points. _name means internal, please don't touch. __name is stored as _ClassName__name. Mangling avoids clashes in subclasses. Change data only through safe methods.

## Slide 4 · Code walkthrough · 1:08–1:51

Let's look at the code. BankAccount stores the balance in an attribute that starts with a double underscore. The deposit method rejects amounts that are zero or negative, then adds the money. The balance method returns the hidden value. After depositing 50, the balance is 150. Trying to read the double underscore name from outside raises an attribute error, which we catch. The last line uses the mangled name, with the class name in front. It works, but real code should avoid it.

## Slide 5 · Run it: the output · 1:51–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: Reading acct.__balance raised an AttributeError. The mangled name _BankAccount__balance still gave 150.

## Slide 6 · Tips and good habits · 2:09–2:28

A quick tip: Python relies on convention: _name means 'please do not touch'. And a good habit to build: Expose safe methods instead of letting outside code change data directly.

## Slide 7 · Remember this · 2:28–2:40

If you remember one thing from this lecture, make it this. Encapsulation protects an object's data.

## Slide 8 · Lab time · 2:40–3:35

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, A guarded wallet: Write Wallet with a private __coins starting at 0, add(n) that ignores n of 0 or less, and total(). Add 5, -3 and 2, then print total(). Exercise 2, See the mangled name: Create s = Secret(). Print s._hint, then print sorted(vars(s)) to see the names Python really stored. Exercise 3, No clash in a child: Write Child(Parent): its __init__ calls super().__init__() then sets its own self.__id = "C", and child_id() returns it. Print parent_id() and child_id(). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:35–3:58

Great work. In this lecture you learned to mark internal attributes with a single underscore, explain how double underscore name mangling works and protect data behind methods that validate changes. Next up: Abstract Base Classes with abc. See you there.
