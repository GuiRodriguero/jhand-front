import { describe, expect, it } from 'vitest';
import { hintPosition } from './hintPosition';

const VIEWPORT = { width: 1000, height: 800 };

describe('hintPosition', () => {
  it('opens below, centered on the trigger', () => {
    expect(hintPosition({ top: 100, bottom: 120, left: 480, width: 40 }, VIEWPORT)).toEqual({ left: 340, top: 128 });
  });

  it('opens above when there is more room there', () => {
    expect(hintPosition({ top: 700, bottom: 720, left: 480, width: 40 }, VIEWPORT)).toEqual({ left: 340, bottom: 108 });
  });

  it('stays inside the left edge', () => {
    expect(hintPosition({ top: 100, bottom: 120, left: 0, width: 40 }, VIEWPORT).left).toBe(8);
  });

  it('stays inside the right edge', () => {
    expect(hintPosition({ top: 100, bottom: 120, left: 960, width: 40 }, VIEWPORT).left).toBe(672);
  });
});
