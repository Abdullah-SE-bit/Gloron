// Run: node lib/quality-governor.test.ts
import assert from "node:assert";
import { createGovernor } from "./quality-governor.ts";

// Plays `seconds` of frames at a steady rate and returns every level change.
function play(governor: ReturnType<typeof createGovernor>, seconds: number, fps: number, active = true) {
  const changes: number[] = [];
  for (let t = 0; t < seconds; t += 1 / fps) {
    const next = governor.frame(1 / fps, active);
    if (next !== null) changes.push(next);
  }
  return changes;
}

// A machine that keeps up is never touched, however long it runs.
assert.deepStrictEqual(play(createGovernor(), 120, 60), []);
assert.deepStrictEqual(play(createGovernor(), 120, 50), []);

// A struggling machine (about 25 fps) steps down twice and then stops.
const slow = createGovernor();
assert.deepStrictEqual(play(slow, 60, 25), [1, 2]);
assert.strictEqual(slow.level, 2);

// Nothing happens during the warm-up seconds.
assert.deepStrictEqual(play(createGovernor(), 3, 20), []);

// A throttled tab (1 to 5 fps while still "visible") is not a slow page.
assert.deepStrictEqual(play(createGovernor(), 120, 1), []);
assert.deepStrictEqual(play(createGovernor(), 120, 5), []);

// A hidden or unfocused tab never counts, and its slow frames are forgotten.
assert.deepStrictEqual(play(createGovernor(), 60, 20, false), []);
const resumed = createGovernor();
play(resumed, 6, 60);
play(resumed, 2, 20); // one bad window (a strike)...
play(resumed, 10, 20, false); // ...then the tab is hidden: the strike is dropped
play(resumed, 2, 20); // one more bad window would have made two strikes in a row
assert.strictEqual(resumed.level, 0);
assert.deepStrictEqual(play(resumed, 4, 20), [1]); // two fresh bad windows do count

// A single long hitch in a healthy run is not a strike.
const hitch = createGovernor();
play(hitch, 5, 60);
assert.strictEqual(hitch.frame(0.3, true), null);
assert.deepStrictEqual(play(hitch, 60, 60), []);

// One slow window followed by a healthy one resets the count.
const flaky = createGovernor();
play(flaky, 4, 60);
play(flaky, 2, 30);
play(flaky, 2, 60);
play(flaky, 2, 30);
assert.strictEqual(flaky.level, 0);

// A level reached earlier in the visit is kept, and capped.
const saved = createGovernor();
saved.resume(5);
assert.strictEqual(saved.level, 2);
assert.deepStrictEqual(play(saved, 60, 20), []);

console.log("all checks passed");
