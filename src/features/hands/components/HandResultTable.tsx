import { ChevronRight } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { PlayingCard } from '@/components/ui/playing-card/PlayingCard';
import { parseCards } from '@/components/ui/playing-card/parseCards';
import { JHandTable } from '@/components/ui/table/JHandTable';
import { cn } from '@/lib/cn';
import { formatDateTime } from '@/lib/format';
import { handReplayPath } from '@/lib/routes';
import type { SessionType } from '@/lib/sessionType';
import { signedTextClass } from '@/lib/signedTextClass';
import type { HandResult } from '../types/handResult.types';
import { formatBigBlinds, formatPot } from '../utils/handResultTableUtils';

interface HandResultTableProps {
  readonly hands: readonly HandResult[];
  readonly sessionType: SessionType;
  readonly isLoading: boolean;
  readonly isRefreshing?: boolean;
  readonly isError: boolean;
  readonly emptyAction?: ReactNode;
  readonly onRetry: () => void;
}

const CELL = 'px-4 py-2.5';

function renderCards(value: string | null) {
  const cards = parseCards(value);
  if (cards.length === 0) return '-';

  return (
    <div className="flex items-center gap-1">
      {cards.map((card, index) => (
        <PlayingCard key={`${card.rank}${card.suit}-${index}`} rank={card.rank} suit={card.suit} size="sm" />
      ))}
    </div>
  );
}

export function HandResultTable({ hands, sessionType, ...tableState }: HandResultTableProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const openReplay = (event: MouseEvent<HTMLTableRowElement>, handId: string) => {
    if (event.target instanceof Element && event.target.closest('a')) return;
    void navigate(handReplayPath(handId));
  };

  return (
    <JHandTable
      {...tableState}
      isEmpty={hands.length === 0}
      header={
        <>
          <th scope="col" className={cn(CELL, 'font-medium')}>
            {t('handResult.table.position')}
          </th>
          <th scope="col" className={cn(CELL, 'font-medium')}>
            {t('handResult.table.cards')}
          </th>
          <th scope="col" className={cn(CELL, 'font-medium text-right')}>
            {t('handResult.table.netProfit')}
          </th>
          <th scope="col" className={cn(CELL, 'font-medium')}>
            {t('handResult.table.board')}
          </th>
          <th scope="col" className={cn(CELL, 'font-medium')}>
            {t('handResult.table.handRank')}
          </th>
          <th scope="col" className={cn(CELL, 'font-medium text-right')}>
            {t('handResult.table.totalPot')}
          </th>
          <th scope="col" className={cn(CELL, 'font-medium')}>
            {t('handResult.table.dateTime')}
          </th>
          <th scope="col" className={cn(CELL, 'font-medium')}>
            {t('handResult.table.sessionId')}
          </th>
          <th scope="col" className={CELL}>
            <span className="sr-only">{t('handResult.table.details')}</span>
          </th>
        </>
      }
    >
      {hands.map((hand) => (
        <tr
          key={hand.handId}
          className="border-b border-border-subtle hover:bg-surface-light/50 transition-colors cursor-pointer group"
          onClick={(event) => openReplay(event, hand.handId)}
        >
          <td className={cn(CELL, 'font-medium text-foreground-strong')}>{hand.position ?? '-'}</td>
          <td className={CELL}>{renderCards(hand.heroCards)}</td>
          <td className={cn(CELL, 'text-right text-base font-bold tabular-nums', signedTextClass(hand.netProfitInBb))}>
            {formatBigBlinds(hand.netProfitInBb)}
          </td>
          <td className={CELL}>{renderCards(hand.board)}</td>
          <td className={CELL}>{hand.handRank ? t(`handRank.${hand.handRank}`) : '-'}</td>
          <td className={cn(CELL, 'text-right tabular-nums')}>{formatPot(hand.totalPot, sessionType)}</td>
          <td className={cn(CELL, 'tabular-nums')}>{formatDateTime(hand.date)}</td>
          <td className={CELL}>
            <div className="max-w-48 truncate" title={hand.sessionExternalId}>
              {hand.sessionExternalId}
            </div>
          </td>
          <td className={cn(CELL, 'text-right text-foreground-muted group-hover:text-primary-content')}>
            <Link
              to={handReplayPath(hand.handId)}
              aria-label={t('handResult.table.openReplay', { handId: hand.handId })}
              className="inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </td>
        </tr>
      ))}
    </JHandTable>
  );
}
