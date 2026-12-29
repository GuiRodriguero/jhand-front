import { useTranslation } from 'react-i18next';
import { JHandTable } from '@/components/ui/table/JHandTable';
import { ImportHandsLink } from '@/components/import-hands-link/ImportHandsLink';
import { cn } from '@/lib/cn';
import { formatDateTime } from '@/lib/format';
import { signedTextClass } from '@/lib/signedTextClass';
import type { CashSession } from '../types/session.types';
import { formatSessionMoney, formatSessionProfit } from '../utils/sessionTableUtils';
import { SessionTableRow } from './SessionTableRow';

interface CashSessionTableProps {
  readonly sessions: readonly CashSession[];
  readonly isLoading: boolean;
  readonly isRefreshing?: boolean;
  readonly isError: boolean;
  readonly onRetry: () => void;
}

export function CashSessionTable({ sessions, ...tableState }: CashSessionTableProps) {
  const { t } = useTranslation();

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
            {t('sessions.table.bigBlind')}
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
          <td className="p-4 text-right tabular-nums">{formatSessionMoney(session.bigBlind, session)}</td>
          <td className={cn('p-4 text-right text-base font-bold tabular-nums', signedTextClass(session.netProfit))}>
            {formatSessionProfit(session.netProfit, session)}
          </td>
        </SessionTableRow>
      ))}
    </JHandTable>
  );
}
