import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/cn';
import { formatNumber } from '@/lib/format';
import { signedTextClass } from '@/lib/signedTextClass';
import type { ResultsMetrics } from '../types/results.types';
import { formatBb } from '../utils/resultsFormat';

export interface ResultsBreakdownRow extends ResultsMetrics {
  readonly key: string;
  readonly label: string;
}

interface ResultsBreakdownTableProps {
  readonly keyHeader: string;
  readonly rows: readonly ResultsBreakdownRow[];
  readonly total: ResultsMetrics;
}

const CELL = 'py-2 px-3 text-right tabular-nums';

function renderMetricCells(metrics: ResultsMetrics) {
  return (
    <>
      <td className={CELL}>{formatNumber(metrics.hands)}</td>
      <td className={cn(CELL, 'font-bold', signedTextClass(metrics.winLossInBb))}>
        {formatBb(metrics.winLossInBb, 1)}
      </td>
      <td className={cn(CELL, signedTextClass(metrics.allInEvInBb))}>{formatBb(metrics.allInEvInBb, 1)}</td>
      <td className={cn(CELL, signedTextClass(metrics.bbPer100))}>{formatBb(metrics.bbPer100, 1)}</td>
      <td className={cn(CELL, 'pr-0', signedTextClass(metrics.evBbPer100))}>{formatBb(metrics.evBbPer100, 1)}</td>
    </>
  );
}

export function ResultsBreakdownTable({ keyHeader, rows, total }: ResultsBreakdownTableProps) {
  const { t } = useTranslation();

  if (rows.length === 0) {
    return <p className="p-8 text-center text-foreground-muted">{t('default.emptyResult')}</p>;
  }

  return (
    <div className="overflow-x-auto custom-scrollbar">
      <table className="w-full text-left border-collapse text-sm whitespace-nowrap">
        <thead className="border-b border-border">
          <tr className="text-sm">
            <th scope="col" className="py-2 pr-3 font-medium">
              {keyHeader}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              {t('results.metrics.hands')}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              {t('results.metrics.winLossInBb')}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              {t('results.metrics.allInEvInBb')}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              {t('results.metrics.bbPer100')}
            </th>
            <th scope="col" className="py-2 pl-3 font-medium text-right">
              {t('results.metrics.evBbPer100')}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-border-subtle">
              <th scope="row" className="py-2 pr-3 font-medium text-foreground-strong">
                {row.label}
              </th>
              {renderMetricCells(row)}
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t border-border">
          <tr>
            <th scope="row" className="py-2 pr-3 font-bold text-foreground-strong">
              {t('results.breakdown.total')}
            </th>
            {renderMetricCells(total)}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
