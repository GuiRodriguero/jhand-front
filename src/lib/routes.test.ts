import { describe, expect, it } from 'vitest';
import { handReplayPath, sessionDetailPath, sessionHandsPath } from './routes';

describe('session routes', () => {
  it('encodes the session id of the detail path', () => {
    expect(sessionDetailPath("HH Piccolo - $0.01-$0.02 Hold'em")).toBe(
      "/sessions/HH%20Piccolo%20-%20%240.01-%240.02%20Hold'em",
    );
  });
});

describe('hand routes', () => {
  it('filters the Hands view by session', () => {
    expect(sessionHandsPath('CASH_GAME', 'HH $0.01')).toBe('/hand-result?type=CASH_GAME&sessionExternalId=HH+%240.01');
  });

  it('encodes the hand id of the replay path', () => {
    expect(handReplayPath('259859224424')).toBe('/hand-result/259859224424');
  });
});
