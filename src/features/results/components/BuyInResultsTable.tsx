import { useTranslation } from 'react-i18next';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { cn } from '@/lib/cn';
import { formatPercentage } from '@/lib/format';
import { signedTextClass } from '@/lib/signedTextClass';
import type { BuyInResults } from '../types/tournamentResults.types';
import { formatMoney } from '../utils/resultsFormat';

interface BuyInResultsTableProps {
  readonly rows: readonly BuyInResults[];
}

const CELL = 'py-2 px-3 text-right tabular-nums';

export function BuyInResultsTable({ rows }: BuyInResultsTableProps) {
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
              {t('results.tournaments.buyIn')}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              {t('results.tournaments.tournaments')}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              {t('results.tournaments.totalPrize')}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              {t('results.tournaments.netProfit')}
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              <PokerTerm term="metric.roi">{t('results.tournaments.roi')}</PokerTerm>
            </th>
            <th scope="col" className="py-2 px-3 font-medium text-right">
              <PokerTerm term="metric.itm">{t('results.tournaments.itm')}</PokerTerm>
            </th>
            <th scope="col" className="py-2 pl-3 font-medium text-right">
              {t('results.tournaments.wins')}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.buyIn} className="border-b border-border-subtle last:border-b-0">
              <th scope="row" className="py-2 pr-3 font-medium text-foreground-strong tabular-nums">
                {formatMoney(row.buyIn)}
              </th>
              <td className={CELL}>{row.tournaments}</td>
              <td className={CELL}>{formatMoney(row.totalPrize)}</td>
              <td className={cn(CELL, 'font-bold', signedTextClass(row.netProfit))}>
                {formatMoney(row.netProfit, true)}
              </td>
              <td className={cn(CELL, signedTextClass(row.roi))}>{formatPercentage(row.roi)}</td>
              <td className={CELL}>{formatPercentage(row.itmPercentage)}</td>
              <td className={cn(CELL, 'pr-0')}>{row.wins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
