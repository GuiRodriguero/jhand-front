import { api } from '@/lib/axios';
import type { ResultsFilters } from '../types/resultsFilters.types';
import type { ResultsReport } from '../types/results.types';
import type { TournamentResults } from '../types/tournamentResults.types';
import { reportRequestParams, tournamentRequestParams } from '../utils/resultsSearchParams';

function browserTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export const resultsApi = {
  getReport: async (filters: ResultsFilters, signal?: AbortSignal): Promise<ResultsReport> => {
    const { data } = await api.get<ResultsReport>('/v1/results', {
      params: reportRequestParams(filters, browserTimeZone()),
      signal,
    });
    return data;
  },

  getTournamentResults: async (filters: ResultsFilters, signal?: AbortSignal): Promise<TournamentResults> => {
    const { data } = await api.get<TournamentResults>('/v1/tournament-results', {
      params: tournamentRequestParams(filters),
      signal,
    });
    return data;
  },
};
