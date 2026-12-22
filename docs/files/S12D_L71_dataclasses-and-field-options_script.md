# Lecture 71: Dataclasses and Field Options

**Section 12D: Advanced Object-Oriented Python**  ·  Video length 3:50  ·  9 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:20

Welcome to lecture 71: Dataclasses and Field Options. Many classes just hold data, yet still need an init method, a readable print and comparisons. The dataclass decorator writes all of that for you.

## Slide 2 · What you'll learn · 0:20–0:39

By the end of this lecture you'll be able to: define data-holding classes with @dataclass, set safe list defaults with field(default_factory=list) and make read-only and sortable records with frozen and order.

## Slide 3 · The big idea · 0:39–1:05

@dataclass writes __init__, __repr__ and __eq__ for you from simple annotated fields. It is perfect for classes that mainly hold data. Here are the key points. Annotated fields become __init__ parameters. Use field(default_factory=list) for lists. frozen=True makes objects read-only. asdict() turns an object into a dict.

## Slide 4 · Code walkthrough · 1:05–1:47

Let's look at the code. Student is a dataclass with three annotated fields. Name is required, grade defaults to 10, and courses uses field with a default factory, so each student gets a fresh empty list. We create Maya, add Python to her courses and print her with the generated repr. The generated eq method compares field by field, so it prints True. asdict turns her into a dictionary. Point is frozen, so changing x raises a frozen instance error.

## Slide 5 · Run it: the output · 1:47–2:05

Now let's run it. Here's what Python prints. Take a look at the output, and notice: print(s) showed every field with its name. Changing a frozen Point raised FrozenInstanceError.

## Slide 6 · Tips and good habits · 2:05–2:22

A quick tip: Use field(default_factory=list) for mutable defaults and frozen=True for read-only objects. And a good habit to build: A dataclass = less boilerplate for data-holding classes.

## Slide 7 · Remember this · 2:22–2:38

If you remember one thing from this lecture, make it this. @dataclass writes __init__, __repr__ and __eq__ for you from simple annotated fields.

## Slide 8 · Lab time · 2:38–3:27

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, A simple record: Write a Book dataclass with title: str and pages: int = 100. Print Book("Dune", 412) and Book("Notes"). Exercise 2, Sortable versions: Write Version(major, minor) with @dataclass(order=True). Print sorted([Version(1, 2), Version(0, 9), Version(1, 0)]) and Version(2, 0) > Version(1, 9). Exercise 3, A computed field: Write Item(name, price, qty) with total: float = field(init=False), set in __post_init__ to price * qty. Print Item("pen", 1.5, 4). Pause the video, try all three, then check your answers against the solution file.

## Slide 9 · Recap · 3:27–3:50

Great work. In this lecture you learned to define data-holding classes with @dataclass, set safe list defaults with field(default_factory=list) and make read-only and sortable records with frozen and order. Next up: Exception Handling and Custom Errors. See you there.
