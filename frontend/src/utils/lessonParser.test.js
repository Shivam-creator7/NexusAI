import test from "node:test";
import assert from "node:assert/strict";
import { parseLessonContent } from "./lessonParser.js";

test("parseLessonContent returns empty defaults for empty or invalid input", () => {
  assert.deepEqual(parseLessonContent(""), {
    cleanMarkdown: "",
    quiz: null,
    doubts: [],
  });
  assert.deepEqual(parseLessonContent(null), {
    cleanMarkdown: "",
    quiz: null,
    doubts: [],
  });
});

test("parseLessonContent extracts quiz and doubts and strips directive blocks", () => {
  const raw = `### Event Loop Basics

JavaScript executes synchronous code first.

:::quiz
[
  {
    "question": "Which queue runs before macrotasks?",
    "options": ["A) Call stack", "B) Microtask queue", "C) Timer queue", "D) Render queue"],
    "answer": "Option B",
    "explanation": "Microtasks drain right after the call stack empties."
  }
]
:::

:::doubts
[
  "1. Why do Promises run before setTimeout?",
  "- Can microtasks starve rendering?"
]
:::`;

  const result = parseLessonContent(raw, "Event Loop");

  assert.equal(result.cleanMarkdown.includes(":::quiz"), false);
  assert.equal(result.cleanMarkdown.includes(":::doubts"), false);
  assert.match(result.cleanMarkdown, /### Event Loop Basics/);

  assert.ok(result.quiz);
  assert.equal(result.quiz.questions.length, 1);
  assert.deepEqual(result.quiz.options, [
    "Call stack",
    "Microtask queue",
    "Timer queue",
    "Render queue",
  ]);
  assert.equal(result.quiz.answerIndex, 1);

  assert.deepEqual(result.doubts, [
    "Why do Promises run before setTimeout?",
    "Can microtasks starve rendering?",
  ]);
});

test("parseLessonContent provides fallback doubts when none are included", () => {
  const result = parseLessonContent("### Binary Search\n\nHalve the search space each step.", "Binary Search");

  assert.equal(result.quiz, null);
  assert.equal(result.doubts.length, 3);
  assert.ok(result.doubts.some((d) => d.includes("Binary Search")));
});
