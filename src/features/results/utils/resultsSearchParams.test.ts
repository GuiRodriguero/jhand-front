import { describe, expect, it } from 'vitest';
import type { ResultsFilters } from '../types/resultsFilters.types';
import {
  filtersFromSearchParams,
  reportRequestParams,
  toSearchParams,
  tournamentRequestParams,
} from './resultsSearchParams';

const FILTERS: ResultsFilters = { sessionType: 'CASH_GAME', position: '', from: '', to: '' };

describe('filtersFromSearchParams', () => {
  it('defaults to cash, every position and no dates', () => {
    expect(filtersFromSearchParams(new URLSearchParams())).toEqual(FILTERS);
  });

  it('reads valid params', () => {
    expect(
      filtersFromSearchParams(new URLSearchParams('type=TOURNAMENT&position=BTN&from=2026-11-01&to=2026-11-30')),
    ).toEqual({ sessionType: 'TOURNAMENT', position: 'BTN', from: '2026-11-01', to: '2026-11-30' });
  });

  it('drops an unknown position and invalid dates', () => {
    expect(filtersFromSearchParams(new URLSearchParams('position=HJ&from=2026-02-30&to=yesterday'))).toEqual(FILTERS);
  });
});

describe('toSearchParams', () => {
  it('only writes the filters that are set', () => {
    expect(toSearchParams({ ...FILTERS, position: 'SB', from: '2026-11-01' }).toString()).toBe(
      'type=CASH_GAME&position=SB&from=2026-11-01',
    );
  });
});

describe('reportRequestParams', () => {
  it('sends the session type and the zone without optional filters', () => {
    expect(reportRequestParams(FILTERS, 'America/Sao_Paulo')).toEqual({
      sessionType: 'CASH_GAME',
      zone: 'America/Sao_Paulo',
    });
  });

  it('turns the days into a local range with an exclusive end', () => {
    expect(reportRequestParams({ ...FILTERS, position: 'BB', from: '2026-11-01', to: '2026-11-30' }, 'UTC')).toEqual({
      sessionType: 'CASH_GAME',
      position: 'BB',
      from: new Date(2026, 10, 1).toISOString(),
      to: new Date(2026, 11, 1).toISOString(),
      zone: 'UTC',
    });
  });
});

describe('tournamentRequestParams', () => {
  it('asks only for real money tournaments', () => {
    expect(tournamentRequestParams({ ...FILTERS, from: '2026-11-01' })).toEqual({
      realMoney: 'true',
      from: new Date(2026, 10, 1).toISOString(),
    });
  });
});
