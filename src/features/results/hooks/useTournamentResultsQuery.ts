import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { resultsApi } from '../services/resultsApi';
import type { ResultsFilters } from '../types/resultsFilters.types';

export function useTournamentResultsQuery(filters: ResultsFilters) {
  const { from, to } = filters;

  return useQuery({
    queryKey: queryKeys.results.tournaments({ from, to }),
    queryFn: ({ signal }) => resultsApi.getTournamentResults(filters, signal),
    enabled: filters.sessionType === 'TOURNAMENT',
    placeholderData: keepPreviousData,
  });
}
