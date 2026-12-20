import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { resultsApi } from '../services/resultsApi';
import type { ResultsFilters } from '../types/resultsFilters.types';

export function useResultsReportQuery(filters: ResultsFilters) {
  return useQuery({
    queryKey: queryKeys.results.report(filters),
    queryFn: ({ signal }) => resultsApi.getReport(filters, signal),
    placeholderData: (previousData, previousQuery) =>
      previousQuery?.queryKey[2].sessionType === filters.sessionType ? previousData : undefined,
  });
}
