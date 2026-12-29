import { useTranslation } from 'react-i18next';
import { JHandTable } from '@/components/ui/table/JHandTable';
import { ImportHandsLink } from '@/components/import-hands-link/ImportHandsLink';
import { cn } from '@/lib/cn';
import { formatDateTime } from '@/lib/format';
import { signedTextClass } from '@/lib/signedTextClass';
import type { TournamentSession } from '../types/session.types';
import { formatPlacement, formatSessionMoney, formatSessionProfit } from '../utils/sessionTableUtils';
import { SessionTableRow } from './SessionTableRow';
import { TournamentOutcomeIcon } from './TournamentOutcomeIcon';

interface TournamentSessionTableProps {
  readonly sessions: readonly TournamentSession[];
  readonly isLoading: boolean;
  readonly isRefreshing?: boolean;
  readonly isError: boolean;
  readonly onRetry: () => void;
}

export function TournamentSessionTable({ sessions, ...tableState }: TournamentSessionTableProps) {
  const { t, i18n } = useTranslation();

  return (
    <JHandTable
      {...tableState}
      emptyAction={<ImportHandsLink />}
      isEmpty={sessions.length === 0}
      header={
        <>
          <th scope="col" className="p-4 font-medium">
            {t('sessions.table.sessionId')}
          </th>
          <th scope="col" className="p-4 font-medium">
            {t('sessions.table.startTime')}
          </th>
          <th scope="col" className="p-4 font-medium text-right">
            {t('sessions.table.handCount')}
          </th>
          <th scope="col" className="p-4 font-medium text-right">
            {t('sessions.table.finishPosition')}
          </th>
          <th scope="col" className="p-4 font-medium text-right">
            {t('sessions.table.buyIn')}
          </th>
          <th scope="col" className="p-4 font-medium text-right">
            {t('sessions.table.prize')}
          </th>
          <th scope="col" className="p-4 font-medium text-right">
            {t('sessions.table.netProfit')}
          </th>
        </>
      }
    >
      {sessions.map((session) => (
        <SessionTableRow key={session.sessionId} sessionId={session.sessionId} externalId={session.externalId}>
          <td className="p-4">{formatDateTime(session.startTime)}</td>
          <td className="p-4 text-right tabular-nums">{session.handCount ?? '-'}</td>
          <td className="p-4 text-right tabular-nums">
            <span className="inline-flex items-center justify-end gap-2">
              <TournamentOutcomeIcon outcome={session.outcome} />
              {formatPlacement(session.finishPosition, i18n.language)}
            </span>
          </td>
          <td className="p-4 text-right tabular-nums">{formatSessionMoney(session.buyIn, session)}</td>
          <td className="p-4 text-right tabular-nums">{formatSessionMoney(session.prize, session)}</td>
          <td className={cn('p-4 text-right text-base font-bold tabular-nums', signedTextClass(session.netProfit))}>
            {formatSessionProfit(session.netProfit, session)}
          </td>
        </SessionTableRow>
      ))}
    </JHandTable>
  );
}
