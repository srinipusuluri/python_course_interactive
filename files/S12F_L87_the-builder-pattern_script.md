# Lecture 87: The Builder Pattern

**Section 12F: Design Patterns**  ·  Video length 4:07  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 87: The Builder Pattern. Objects with lots of optional parts get messy to create in one call. The Builder pattern lets you put them together step by step, in clear readable calls.

## Slide 2 · What you'll learn · 0:21–0:44

By the end of this lecture you'll be able to: explain when a builder beats a long argument list, write builder methods that return self for chaining and finish building with a build method that returns the object.

## Slide 3 · The big idea · 0:44–1:11

Builder is a creational pattern that builds a complex object step by step instead of passing many arguments at once. Here are the key points. Build complex objects step by step. Each step changes one part. return self allows chained calls. build() hands over the finished object.

## Slide 4 · Code walkthrough · 1:11–1:50

Let's look at the code. A Pizza starts as medium with an empty toppings list. The PizzaBuilder creates a Pizza and offers small steps. The size method sets the size, and add appends a topping. Each step returns self, the builder, so we can chain the next call with a dot. Finally, build hands back the finished pizza. The last lines build a large pizza with cheese and basil in one readable chain.

## Slide 5 · Run it: the output · 1:50–2:09

Now let's run it. Here's what Python prints. Take a look at the output, and notice: The size changed from medium to large. Toppings appear in the order they were added.

## Slide 6 · Tips and good habits · 2:09–2:27

A quick tip: Use it when an object has many optional parts. And a good habit to build: Returning self from each step lets you chain the calls.

## Slide 7 · Remember this · 2:27–2:46

If you remember one thing from this lecture, make it this. Builder is a creational pattern that builds a complex object step by step instead of passing many arguments at once.

## Slide 8 · Lab time · 2:46–3:42

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Chain a step: Give SandwichBuilder a filling(value) method that sets self.fill and returns self. Print SandwichBuilder().filling("egg").fill. Exercise 2, Build a profile: Write ProfileBuilder with name(v) and skill(v) steps that return self and a build() that returns a dict. Build name "Maya" with skills "python" and "sql" and print it. Exercise 3, Query builder: Write QueryBuilder with table(t), where(cond) and build() that returns "SELECT * FROM t WHERE c1 AND c2". Build users with age > 18 and active = 1, then print it. Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:42–4:07

Great work. In this lecture you learned to explain when a builder beats a long argument list, write builder methods that return self for chaining and finish building with a build method that returns the object. Next up: The Adapter Pattern. See you there.
