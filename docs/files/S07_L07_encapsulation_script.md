# Lecture 7: Encapsulation

**Section 07: Object-Oriented Python**  ·  Video length 3:52  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:19

Welcome to lecture 7: Encapsulation. An object's data should not be changed in random ways from outside. Encapsulation keeps data and the methods that guard it together behind a clear interface.

## Slide 2 · What you'll learn · 0:19–0:39

By the end of this lecture you'll be able to: keep data and the methods that change it together, mark internal attributes with a leading underscore and control updates through methods and properties.

## Slide 3 · The big idea · 0:39–1:11

Encapsulation keeps data and the methods that operate on it together. Python uses naming conventions such as _name for internal use and name mangling with __name; it does not enforce strict private access like some languages. Here are the key points. _balance means internal use only. Change data through methods. Methods can check values first. @property gives controlled reading.

## Slide 4 · Code walkthrough · 1:11–1:43

Let's look at the code. BankAccount stores its balance in self underscore balance. The underscore tells other programmers not to touch it directly. The deposit method only adds money when the amount is greater than zero, so bad values are ignored. get balance returns the current value. We open an account with 100, deposit 50, and print the balance.

## Slide 5 · Run it: the output · 1:43–2:01

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The balance went from 100 to 150. We read the balance through get_balance().

## Slide 6 · Tips and good habits · 2:01–2:21

A quick tip: Use properties when you need controlled reading or updating of an attribute. And a good habit to build: A leading underscore signals that an attribute is intended for internal use.

## Slide 7 · Remember this · 2:21–2:36

If you remember one thing from this lecture, make it this. Encapsulation protects an object's internal state through a clear interface.

## Slide 8 · Lab time · 2:36–3:29

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Reject bad deposits: Call deposit(-20) and then deposit(30) on the account below, and print get_balance() after each call. Exercise 2, Safe withdraw: Add withdraw(amount) to Wallet. It subtracts only if there is enough money, else prints Not enough funds. Withdraw 50 then 80 from Wallet(100) and print _cash. Exercise 3, A read-only property: Add a temperature property to Sensor that returns self._celsius. Print s.temperature, then try s.temperature = 5 and print the error type name. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:29–3:52

Great work. In this lecture you learned to keep data and the methods that change it together, mark internal attributes with a leading underscore and control updates through methods and properties. Next up: Abstraction with Abstract Classes. See you there.
