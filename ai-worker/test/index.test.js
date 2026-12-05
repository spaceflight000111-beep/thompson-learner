import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const origin = "https://spaceflight000111-beep.github.io";
const env = {
  ALLOWED_ORIGIN: origin,
  AI_MODEL: "test-model",
  OPENAI_API_KEY: "test-key",
  AI_LIMITER: { limit: async () => ({ success: true }) }
};

function request(body, requestOrigin = origin) {
  return new Request("https://worker.example/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Origin": requestOrigin,
      "CF-Connecting-IP": "203.0.113.1"
    },
    body: JSON.stringify(body)
  });
}

test("rejects requests from origins other than the published site", async () => {
  const response = await worker.fetch(request({ messages: [] }, "https://example.com"), env);
  assert.equal(response.status, 403);
});

test("rejects invalid chat input before calling the AI provider", async () => {
  const response = await worker.fetch(request({
    topicId: "unknown",
    levelId: "beginner",
    messages: []
  }), env);
  assert.equal(response.status, 400);
});

test("limits the number of messages per IP", async () => {
  const limitedEnv = {
    ...env,
    AI_LIMITER: { limit: async () => ({ success: false }) }
  };
  const response = await worker.fetch(request({
    topicId: "travel",
    levelId: "beginner",
    messages: []
  }), limitedEnv);
  assert.equal(response.status, 429);
});

test("returns a concise coach reply without exposing the provider key", async (context) => {
  const originalFetch = globalThis.fetch;
  context.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async (_url, options) => {
    assert.match(options.headers.Authorization, /^Bearer test-key$/);
    return Response.json({ choices: [{ message: { content: "Great! Where would you like to go?" } }] });
  };

  const response = await worker.fetch(request({
    topicId: "travel",
    levelId: "beginner",
    messages: [{ role: "user", content: "I want to visit London." }]
  }), env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { reply: "Great! Where would you like to go?" });
});
