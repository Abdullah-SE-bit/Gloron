// Run with: node --test lib/brief.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { buildBrief, mergeBrief } from "./brief.ts";

const empty = { type: "", features: [], stage: "", timing: "", details: "" };

test("no project type means no brief", () => {
  assert.equal(buildBrief(empty), "");
});

test("only answered questions and matching features appear", () => {
  const brief = buildBrief({ ...empty, type: "mobile", features: ["Payments", "VR"], details: "  For shops  " });
  assert.equal(brief, "Project plan\nBuilding: Mobile app\nFeatures: Payments\nDetails: For shops");
});

test("merging keeps the visitor's own words", () => {
  assert.equal(mergeBrief("", "new"), "new");
  assert.equal(mergeBrief("Hello", "new"), "Hello\n\nnew");
  assert.equal(mergeBrief("Hello\n\nold\nThanks", "new", "old"), "Hello\n\nnew\nThanks");
  assert.equal(mergeBrief("Hello\n\nnew", "new"), "Hello\n\nnew");
  assert.equal(mergeBrief("edited by hand", "new", "old"), "edited by hand\n\nnew");
});
