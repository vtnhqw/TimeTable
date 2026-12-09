import { test } from "node:test";
import assert from "node:assert/strict";
import { readBoundedBody, BodyTooLargeError } from "../lib/extraction/body.ts";
test("bounded body accepts exact limit", async () => {
  const bytes = await readBoundedBody(
    new Response("hello").body,
    5,
    new AbortController().signal,
  );
  assert.equal(bytes.toString(), "hello");
});
test("oversized streaming bodies are cancelled without trusting headers", async () => {
  let cancelled = false;
  const stream = new ReadableStream({
    pull(c) {
      c.enqueue(new Uint8Array(6));
    },
    cancel() {
      cancelled = true;
    },
  });
  await assert.rejects(
    readBoundedBody(stream, 5, new AbortController().signal),
    BodyTooLargeError,
  );
  assert.equal(cancelled, true);
});
test("abort cancels a stalled body read", async () => {
  let cancelled = false;
  const controller = new AbortController();
  const stream = new ReadableStream({
    cancel() {
      cancelled = true;
    },
  });
  const reading = readBoundedBody(stream, 100, controller.signal);
  controller.abort();
  await assert.rejects(reading, { name: "AbortError" });
  assert.equal(cancelled, true);
});
