import test from "node:test";
import assert from "node:assert/strict";
import { addChatTokenUsage } from "../utils/tokenUsage.js";

test("addChatTokenUsage initializes usage object when missing", () => {
  const chat = {};
  addChatTokenUsage(chat, {
    promptTokens: 120,
    completionTokens: 80,
    totalTokens: 200,
  });

  assert.deepEqual(chat.usage, {
    promptTokens: 120,
    completionTokens: 80,
    totalTokens: 200,
  });
});

test("addChatTokenUsage accumulates token counts across calls", () => {
  const chat = {
    usage: {
      promptTokens: 50,
      completionTokens: 25,
      totalTokens: 75,
    },
  };

  addChatTokenUsage(chat, {
    promptTokens: 30,
    completionTokens: 45,
    totalTokens: 75,
  });

  assert.deepEqual(chat.usage, {
    promptTokens: 80,
    completionTokens: 70,
    totalTokens: 150,
  });
});

test("addChatTokenUsage handles missing or partial usage safely", () => {
  const chat = {};
  addChatTokenUsage(chat);
  assert.deepEqual(chat.usage, {
    promptTokens: 0,
    completionTokens: 0,
    totalTokens: 0,
  });

  addChatTokenUsage(chat, { promptTokens: 15 });
  assert.deepEqual(chat.usage, {
    promptTokens: 15,
    completionTokens: 0,
    totalTokens: 0,
  });
});
