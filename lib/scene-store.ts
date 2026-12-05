// Where the background scene should be heading. Written by SceneDirector on
// scroll and route changes, read (and eased towards) by the render loop.
export const SHAPE = { globe: 0, network: 1, horizon: 2 } as const;

export type SceneTarget = {
  shape: number;
  /** Horizontal offset as a fraction of the visible width. */
  x: number;
  /** 0..1 brightness; lower behind text-heavy pages. */
  dim: number;
};

export const sceneTarget: SceneTarget = { shape: SHAPE.globe, x: 0.24, dim: 1 };

let wake: () => void = () => {};
export const onSceneChange = (callback: () => void) => {
  wake = callback;
};
export function setScene(next: Partial<SceneTarget>) {
  Object.assign(sceneTarget, next);
  wake();
}
