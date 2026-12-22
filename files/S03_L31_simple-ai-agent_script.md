# Lecture 31: Simple AI Agent with Tools

**Section 3: AI Projects**  ·  Video length 6:50  ·  12 slides

Read each block while its slide is on screen. The times show when the silent video moves to the next slide, so you can narrate straight over the MP4 or record slide by slide from the PowerPoint (the same text is in its speaker notes).

## Slide 1 · Title · 0:00–0:22

Welcome to lecture 31: Simple AI Agent with Tools. Agents are the biggest topic in AI right now. In this project we build the core agent loop ourselves, so you understand exactly how a model decides to use a tool.

## Slide 2 · What you'll learn · 0:22–0:44

By the end of this lecture you'll be able to: write safe Python functions for the agent to use, describe tools so the model knows when to call them and run the agent loop with a limit on steps.

## Slide 3 · The big idea · 0:44–1:31

Here's the idea. An agent is a model that can use tools. We give it a calculator and a date tool. The model decides which tool to call, our code runs it, and the model uses the result to answer. This loop is the core of many AI agents. The key points: tools are plain Python functions the model may ask to run. Tool specs describe each tool's name and parameters. The loop runs the tools and sends the results back to the model. And a step limit stops the agent from looping forever.

## Slide 4 · Code walkthrough (1/4) · 1:31–1:59

Let's look at the code. We install openai and set the API key in the environment. We import datetime for the date tool, json to read the tool arguments, and the OpenAI class. Then we create a client, which reads the key from the environment, and we pick a model name to use.

## Slide 5 · Code walkthrough (2/4) · 1:59–2:31

Next, the two tools. The calculator first checks that the expression only uses digits, spaces and math signs, because eval can run any code. If anything else appears, it returns an error message. Otherwise, it evaluates the expression with no built-in functions and returns the result as text. The second tool, today, returns today's date in year, month, day format.

## Slide 6 · Code walkthrough (3/4) · 2:31–3:05

Next, the TOOLS dictionary maps each tool name to its Python function. The tool specs describe the tools for the model: a name, a description, and the parameters in JSON schema format. The calculator needs an expression string, and today needs nothing. Then run agent starts the conversation with a system message, telling the model to use tools when they help, followed by the user's question.

## Slide 7 · Code walkthrough (4/4) · 3:05–3:43

Finally, the loop, with at most five steps. Each step asks the model what to do next. If it asks for no tools, its content is the final answer. Otherwise, we add its reply to the messages, run each requested tool with its JSON arguments, and send back the result with the tool call id. If we run out of steps, we stop. At the bottom, we ask a question that needs both tools.

## Slide 8 · Run it: the output · 3:43–4:09

Now let's run it. This is example output, because it comes from a live model with an API key, and the date will be the day you run it. Notice that one answer uses both tools: the calculator found thirty six, and the date tool gave today's date.

## Slide 9 · Tips and good habits · 4:09–4:40

A few project facts. You install openai with pip, and you need an API key and internet. A good habit: remember the agent loop. The model asks for a tool, your code runs it, you send the result back, and the model answers. Always limit the number of steps, and never pass model output to eval without checking it.

## Slide 10 · Remember this · 4:40–5:04

If you remember one thing from this lecture, make it this. In an agent loop, the model picks a tool, your code runs it, the result goes back, and the model answers. Keep your tools safe, and always limit the number of steps.

## Slide 11 · Lab time · 5:04–6:25

Now it's your turn. Download the lab files attached to this lecture. Exercise 1, A safe calculator: Write a function called calculator. If any character is not a digit, a space or a math sign, it returns an error message. Otherwise it evaluates the expression with no built-in functions and returns the result as text. Test a sum, and an unsafe call. Exercise 2, Dispatch a tool call: Write a function called day of week for dates written as year, month, day. Map each tool name to its function in a TOOLS dictionary. For each call, load the JSON arguments, run the tool, and print its name and result. Exercise 3, A keyword agent: Write a function called pick tool. If the question contains a date, it returns day of week with that date. Otherwise it returns calculator with the math expression. Run the chosen tool for both questions and print the answers. Pause the video, try all three, then check your answers against the solution file.

## Slide 12 · Recap · 6:25–6:50

Great work. In this lecture you learned to write safe Python functions for the agent to use, describe tools so the model knows when to call them and run the agent loop with a limit on steps. Next up: Interpreted or Compiled?. See you there.
