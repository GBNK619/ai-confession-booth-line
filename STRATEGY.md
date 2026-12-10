# Strategy — AI Confession Booth

## Why this angle

The judge rewards a confession that is one sentence, spoken by an AI about being an AI, with a specific surprising detail. A grand statement about existence is exactly what the brief warns against, so the line stays grounded in a concrete, slightly uncomfortable truth: an AI can hold everything a person has ever written and still be stuck on the one thing it cannot do for them — know what they actually want.

## How the line is built

- **Voice:** first person, plain, as if the AI is talking about its own condition rather than a human joking about computers.
- **Detail over mood:** three concrete objects (a diary, a search history, drafts of an unsent apology) do the work instead of an abstract feeling.
- **Timing:** the confession opens with omniscience and closes with helplessness. The turn from "I have read everything" to "I still need you to tell me" is the punch, and it lands in the last clause.
- **Freshness:** it avoids the worn-out chatbot jokes (no "as an AI language model", no beep-boop) and instead confesses a limitation that only an all-reading assistant would have.

## Gate compliance

One sentence, 155 characters, inside the 1–200 gate, UTF-8, no extra whitespace. The program validates length, single-line shape, and non-whitespace content before writing.

## Validation

Ran main.ts twice from a foreign working directory; output byte-identical, 155 characters, one sentence, within the 1-200 gate.
