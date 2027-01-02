export const HINT_WIDTH = 320;

const GAP = 8;

interface TriggerRect {
  readonly top: number;
  readonly bottom: number;
  readonly left: number;
  readonly width: number;
}

interface Viewport {
  readonly width: number;
  readonly height: number;
}

export interface HintPosition {
  readonly left: number;
  readonly top?: number;
  readonly bottom?: number;
}

export function hintPosition(trigger: TriggerRect, viewport: Viewport): HintPosition {
  const centered = trigger.left + trigger.width / 2 - HINT_WIDTH / 2;
  const left = Math.max(GAP, Math.min(centered, viewport.width - HINT_WIDTH - GAP));
  const spaceBelow = viewport.height - trigger.bottom;

  return spaceBelow >= trigger.top
    ? { left, top: trigger.bottom + GAP }
    : { left, bottom: viewport.height - trigger.top + GAP };
}
