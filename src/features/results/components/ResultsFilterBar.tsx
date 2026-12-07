import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { JHandSelect } from '@/components/ui/select/JHandSelect';
import { JHandInput } from '@/components/ui/text-input/JHandInput';
import { isPosition, POSITIONS } from '@/lib/position';
import type { ResultsFilters } from '../types/resultsFilters.types';

interface ResultsFilterBarProps {
  readonly value: ResultsFilters;
  readonly onChange: (patch: Partial<ResultsFilters>) => void;
}

export function ResultsFilterBar({ value, onChange }: ResultsFilterBarProps) {
  const { t } = useTranslation();
  const hasFilters = value.position !== '' || value.from !== '' || value.to !== '';
  const positionOptions = [
    { value: '', label: t('results.filters.allPositions') },
    ...POSITIONS.map((position) => ({ value: position, label: position })),
  ];

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="w-36">
        <JHandSelect
          label={t('results.filters.position')}
          value={value.position}
          options={positionOptions}
          onChange={(event) => onChange({ position: isPosition(event.target.value) ? event.target.value : '' })}
        />
      </div>
      <div className="w-40">
        <JHandInput
          label={t('results.filters.from')}
          type="date"
          value={value.from}
          max={value.to || undefined}
          onChange={(event) => onChange({ from: event.target.value })}
        />
      </div>
      <div className="w-40">
        <JHandInput
          label={t('results.filters.to')}
          type="date"
          value={value.to}
          min={value.from || undefined}
          onChange={(event) => onChange({ to: event.target.value })}
        />
      </div>
      {hasFilters && (
        <JHandButton variant="ghost" onClick={() => onChange({ position: '', from: '', to: '' })}>
          <X size={16} aria-hidden="true" />
          {t('results.filters.clear')}
        </JHandButton>
      )}
    </div>
  );
}
