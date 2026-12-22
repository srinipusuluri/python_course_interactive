# Lecture 71: Unit Test Your Code

**Section 7: Interview Q&A: Real Scenarios**  ·  Video length 5:33  ·  10 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:21

Welcome to lecture 71: Unit Test Your Code. Almost every interview ends up at testing, because tests are how teams change code without fear. Here is a small, complete unit test you can write from memory.

## Slide 2 · What you'll learn · 0:21–0:42

By the end of this lecture you'll be able to: write a unittest TestCase with test methods, test the normal case, an edge case and an error and run a test suite and read the result.

## Slide 3 · The big idea · 0:42–1:28

Here's the interview question: how do you test a function? Show a simple unit test. The answer: write small automated tests with unittest, which is built into Python, or with pytest. Test the normal cases, the edge cases and the expected errors, and run them on every change. Tests document behavior and catch regressions early. The key points: unittest is built in, and pytest is a popular choice too. Each test method name starts with test. Assert raises checks the right error. And tests catch bugs before your users do.

## Slide 4 · Code walkthrough (1/2) · 1:28–2:06

Let's look at the code. We import io and unittest. The apply discount function raises a Value Error if the percent is outside zero to one hundred, and otherwise returns the discounted price, rounded to two places. The Test Discount class has three tests. Test normal checks fifteen percent off one hundred is eighty five. Test zero percent checks nothing changes. Test invalid percent checks that one hundred twenty raises a Value Error.

## Slide 5 · Code walkthrough (2/2) · 2:06–2:34

Now we run the tests from inside the script. We load all tests from the Test Discount class into a suite. The text test runner writes its report into a string IO object, so it stays quiet. Then we print how many tests ran, how many failed, and whether all of them passed.

## Slide 6 · Run it: the output · 2:34–2:57

Now let's run it. Here's what Python prints. Three tests ran, with zero failures, and all passed is True. In a real project you would usually run the tests from the command line, with python dash m unittest or with pytest.

## Slide 7 · Tips and good habits · 2:57–3:28

A likely follow-up: give your tests names that describe the behavior, so a failure explains itself. And keep tests independent, so each one sets up its own data and never depends on another test running first. To say it in one line: test the normal case, the edge case and the error case, and run them on every change.

## Slide 8 · Remember this · 3:28–3:49

If you remember one thing from this lecture, make it this. Write small automated tests with unittest or pytest. Cover the normal case, an edge case and the error case, and run them on every change.

## Slide 9 · Lab time · 3:49–5:09

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, Start with assert: Write a function called add. Assert that two plus three equals five, and print assert passed. Then, inside a try and except block, assert that two plus two equals five with a message, and print caught and the error. Exercise 2, A unittest TestCase: Write a function called is even, and a test case with three tests: an even number, an odd number and zero. Run it with the text test runner writing to a string IO object. Print the number of tests run and whether they all passed. Exercise 3, Make the error test pass: The tests expect the average of an empty list to raise a Value Error. Write the average function so both tests pass, run the Test Average class, and print the number of tests run, failures and errors. Pause the video, try all three, then check your answers against the solution file.

## Slide 10 · Recap · 5:09–5:33

Great work. In this lecture you learned to write a unittest TestCase with test methods, test the normal case, an edge case and an error and run a test suite and read the result. Next up: Naming and PEP 8 Style. See you there.
