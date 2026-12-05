// Run with: node --test lib/search.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { search } from "./search.ts";

const items = [
  { href: "/work", label: "Our work", kind: "Page" },
  { href: "/work/a", label: "Study app", kind: "Project", keywords: "React AI" },
  { href: "/faq#1", label: "Do you build React sites?", kind: "Question" },
];

test("an empty query lists pages only", () => {
  assert.deepEqual(search(items, "  ").map((i) => i.href), ["/work"]);
});

test("title matches rank above keyword matches", () => {
  assert.deepEqual(search(items, "react").map((i) => i.href), ["/faq#1", "/work/a"]);
});

test("every word has to match", () => {
  assert.deepEqual(search(items, "study ai").map((i) => i.href), ["/work/a"]);
  assert.deepEqual(search(items, "study python"), []);
});
