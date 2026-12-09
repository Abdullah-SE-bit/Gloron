// Decides when the 3D scene should step down to a lighter page. No imports, so it can be tested on its own.
//
// Frames are counted in two-second windows. A window below MIN_FPS is a strike; two strikes in a row
// lighten the page by one level (at most MAX_LEVEL), and it never steps back up, so quality cannot flap.
// A window below THROTTLED_FPS is not a strike: the browser has throttled the tab (covered window,
// background, battery) and the page is not what is slow.

export const MIN_FPS = 45;
export const THROTTLED_FPS = 8;
export const MAX_LEVEL = 2;
const WARM_UP = 3; // seconds: the first frames include shader compiling and the intro
const WINDOW = 2; // seconds

export function createGovernor() {
  let level = 0;
  let warm = 0;
  let frames = 0;
  let time = 0;
  let strikes = 0;

  return {
    get level() {
      return level;
    },
    /** Start from a level reached earlier in this visit. */
    resume(saved: number) {
      level = Math.min(MAX_LEVEL, Math.max(0, saved));
    },
    /** Feed every rendered frame (delta in seconds). Returns the new level when it steps down, else null. */
    frame(delta: number, active: boolean): number | null {
      if (level >= MAX_LEVEL) return null;
      if (!active) {
        // Hidden or unfocused: whatever happens now says nothing about the page.
        frames = time = strikes = 0;
        return null;
      }
      warm += delta;
      if (warm < WARM_UP) return null;
      frames += 1;
      time += delta;
      if (time < WINDOW) return null;
      const fps = frames / time;
      strikes = fps < THROTTLED_FPS ? 0 : fps < MIN_FPS ? strikes + 1 : 0;
      frames = time = 0;
      if (strikes < 2) return null;
      strikes = 0;
      level += 1;
      return level;
    },
  };
}
