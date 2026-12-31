import { useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { formatLongDate, formatShortMonth, formatShortWeekday } from '@/lib/format';
import { sessionsPath } from '@/lib/routes';
import type { ActivityDay, ActivityLevel } from '../types/activity.types';
import { DAYS_IN_WEEK, monthLabels, nextActivityIndex } from '../utils/activityCalendar';

const LEVELS: readonly ActivityLevel[] = [0, 1, 2, 3, 4];

const LEVEL_STYLES: Record<ActivityLevel, string> = {
  0: 'bg-activity-0',
  1: 'bg-activity-1',
  2: 'bg-activity-2',
  3: 'bg-activity-3',
  4: 'bg-activity-4',
};

const LABELED_WEEKDAYS = [1, 3, 5];

const TOOLTIP_EDGE_DISTANCE = 144;

interface ActivityCalendarProps {
  readonly days: readonly ActivityDay[];
}

interface Tooltip {
  readonly index: number;
  readonly left: number;
  readonly top: number;
}

function scrollToLatest(node: HTMLDivElement | null) {
  if (node) node.scrollLeft = node.scrollWidth;
}

export function ActivityCalendar({ days }: ActivityCalendarProps) {
  const { t } = useTranslation();
  const [focusableIndex, setFocusableIndex] = useState(days.length - 1);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);

  const weeks = Math.ceil(days.length / DAYS_IN_WEEK);

  const describeDay = ({ count, date }: ActivityDay) =>
    count === 0
      ? t('dashboard.activity.emptyDay', { date: formatLongDate(date) })
      : t('dashboard.activity.day', { count, date: formatLongDate(date) });

  const showTooltip = (index: number, element: HTMLElement) => {
    const { left, width, top } = element.getBoundingClientRect();
    const center = left + width / 2;
    setTooltip({
      index,
      left: Math.max(TOOLTIP_EDGE_DISTANCE, Math.min(center, window.innerWidth - TOOLTIP_EDGE_DISTANCE)),
      top,
    });
  };

  const hideTooltip = () => setTooltip(null);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') hideTooltip();
    const nextIndex = nextActivityIndex(event.key, focusableIndex, days.length);
    if (nextIndex == null) return;
    event.preventDefault();
    event.currentTarget.querySelector<HTMLElement>(`[data-day-index="${nextIndex}"]`)?.focus();
  };

  return (
    <div className="flex flex-col gap-3">
      <div ref={scrollToLatest} onScroll={hideTooltip} className="custom-scrollbar overflow-x-auto p-1">
        <div
          role="group"
          aria-label={t('dashboard.activity.calendarLabel')}
          onKeyDown={handleKeyDown}
          onMouseLeave={hideTooltip}
          className="grid justify-start gap-0.75 text-xs text-foreground-muted"
          style={{ gridTemplateColumns: `max-content repeat(${weeks}, minmax(0.75rem, 1.25rem))` }}
        >
          {monthLabels(days).map(({ date, week }) => (
            <span
              key={week}
              aria-hidden="true"
              className="whitespace-nowrap pb-1"
              style={{ gridRow: 1, gridColumn: week + 2 }}
            >
              {formatShortMonth(date)}
            </span>
          ))}
          {LABELED_WEEKDAYS.map((weekday) => (
            <span
              key={weekday}
              aria-hidden="true"
              className="h-0 self-center pr-2 leading-0"
              style={{ gridRow: weekday + 2, gridColumn: 1 }}
            >
              {formatShortWeekday(days[weekday].date)}
            </span>
          ))}
          {days.map((day, index) => (
            <Link
              key={day.date.getTime()}
              to={sessionsPath(day.mainType)}
              data-day-index={index}
              tabIndex={index === focusableIndex ? 0 : -1}
              aria-label={describeDay(day)}
              onMouseEnter={(event) => showTooltip(index, event.currentTarget)}
              onFocus={(event) => {
                setFocusableIndex(index);
                showTooltip(index, event.currentTarget);
              }}
              onBlur={hideTooltip}
              className={cn(
                'aspect-square rounded-sm hover:ring-1 hover:ring-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground-strong active:opacity-80',
                LEVEL_STYLES[day.level],
              )}
              style={{ gridRow: (index % DAYS_IN_WEEK) + 2, gridColumn: Math.floor(index / DAYS_IN_WEEK) + 2 }}
            />
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="flex items-center gap-1 px-1 text-xs text-foreground-muted">
        <span className="pr-1">{t('dashboard.activity.less')}</span>
        {LEVELS.map((level) => (
          <span key={level} className={cn('size-3 rounded-sm', LEVEL_STYLES[level])} />
        ))}
        <span className="pl-1">{t('dashboard.activity.more')}</span>
      </div>

      {tooltip && days[tooltip.index] && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-border bg-surface-lighter px-2.5 py-1.5 text-xs text-foreground-strong shadow-md"
          style={{ left: tooltip.left, top: tooltip.top - 6 }}
        >
          {describeDay(days[tooltip.index])}
        </div>
      )}
    </div>
  );
}
