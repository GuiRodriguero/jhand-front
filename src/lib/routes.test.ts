import { describe, expect, it } from 'vitest';
import { handReplayPath, sessionHandsPath } from './routes';

describe('hand routes', () => {
  it('filters the Hands view by session', () => {
    expect(sessionHandsPath('CASH_GAME', 'HH $0.01')).toBe('/hand-result?type=CASH_GAME&sessionId=HH+%240.01');
  });

  it('encodes the hand id of the replay path', () => {
    expect(handReplayPath('259859224424')).toBe('/hand-result/259859224424');
  });
});
