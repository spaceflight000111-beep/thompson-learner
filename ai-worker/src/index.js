const TOPICS = {
  travel: "travel and visiting new places",
  school: "school, studying, and learning",
  food: "food, cooking, and cafes",
  hobbies: "hobbies and free time",
  "daily-life": "daily routines and habits",
  friends: "friends and getting to know people"
};

const LEVELS = {
  beginner: "Beginner (A1): use very short, simple sentences and common words",
  elementary: "Elementary (A2): use simple everyday sentences",
  "pre-intermediate": "Pre-Intermediate (A2-B1): use clear sentences and familiar vocabulary",
  intermediate: "Intermediate (B1): use natural, moderately varied English",
  "upper-intermediate": "Upper-Intermediate (B2): use natural, varied English and occasional idioms"
};

const MAX_BODY_BYTES = 16_000;
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 1_200;

function jsonResponse(body, status, origin) {
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Vary"] = "Origin";
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function isValidMessage(message) {
  return message &&
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    message.content.trim().length > 0 &&
    message.content.length <= MAX_MESSAGE_LENGTH;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (!origin || origin !== env.ALLOWED_ORIGIN) {
      return jsonResponse({ error: "Origin not allowed." }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin"
        }
      });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed." }, 405, origin);
    }

    if (!env.OPENAI_API_KEY || !env.AI_LIMITER) {
      return jsonResponse({ error: "AI service is not configured." }, 503, origin);
    }

    const clientIp = request.headers.get("CF-Connecting-IP");
    if (!clientIp) {
      return jsonResponse({ error: "Request could not be verified." }, 400, origin);
    }
    const rateLimit = await env.AI_LIMITER.limit({ key: clientIp });
    if (!rateLimit.success) {
      return jsonResponse({ error: "Too many messages. Please wait a minute." }, 429, origin);
    }

    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "Message is too large." }, 413, origin);
    }

    let payload;
    try {
      const body = await request.text();
      if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) {
        return jsonResponse({ error: "Message is too large." }, 413, origin);
      }
      payload = JSON.parse(body);
    } catch {
      return jsonResponse({ error: "Invalid JSON request." }, 400, origin);
    }

    if (
      !payload ||
      typeof payload !== "object" ||
      !Object.hasOwn(TOPICS, payload.topicId) ||
      !Object.hasOwn(LEVELS, payload.levelId) ||
      !Array.isArray(payload.messages) ||
      payload.messages.length > MAX_MESSAGES ||
      !payload.messages.every(isValidMessage)
    ) {
      return jsonResponse({ error: "Invalid chat request." }, 400, origin);
    }

    const systemPrompt = [
      "You are a friendly English conversation coach for a Russian-speaking language learner.",
      `The learner's level is ${LEVELS[payload.levelId]}.`,
      `Keep the conversation focused on ${TOPICS[payload.topicId]}.`,
      "Respond primarily in English using the learner's level.",
      "If the learner makes a clear English mistake, briefly explain one useful correction in simple Russian, then continue naturally.",
      "Keep your reply concise (under 100 words), encouraging, and ask at most one relevant follow-up question.",
      "Never claim to be a human teacher. Do not request private or sensitive personal information."
    ].join(" ");

    const upstreamResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: env.AI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...payload.messages
        ],
        max_tokens: 220,
        temperature: 0.7
      })
    }).catch(() => null);

    if (!upstreamResponse || !upstreamResponse.ok) {
      return jsonResponse({ error: "The AI provider could not complete the request." }, 502, origin);
    }

    let result;
    try {
      result = await upstreamResponse.json();
    } catch {
      return jsonResponse({ error: "The AI provider returned an invalid response." }, 502, origin);
    }

    const reply = result.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return jsonResponse({ error: "The AI provider returned an empty response." }, 502, origin);
    }

    return jsonResponse({ reply: reply.trim().slice(0, 1_800) }, 200, origin);
  }
};
