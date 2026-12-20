import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from 'recharts';
import { cn } from '@/lib/cn';
import { niceDomain } from './lineChartScale';

export interface JHandLineSeries {
  readonly key: string;
  readonly label: string;
  readonly color: string;
  readonly values: readonly number[];
}

interface JHandMultiLineChartProps {
  readonly xValues: readonly number[];
  readonly series: readonly JHandLineSeries[];
  readonly ariaLabel: string;
  readonly formatValue: (value: number) => string;
  readonly describePoint: (index: number) => string;
  readonly onPointClick?: (index: number) => void;
  readonly height?: number;
  readonly className?: string;
}

type ChartDatum = Record<string, number>;

const X_KEY = '__x';
const AXIS_TICK = { fill: 'var(--color-foreground-muted)', fontSize: 12 };

export function JHandMultiLineChart({
  xValues,
  series,
  ariaLabel,
  formatValue,
  describePoint,
  onPointClick,
  height = 320,
  className,
}: JHandMultiLineChartProps) {
  if (xValues.length === 0) return null;

  const data: ChartDatum[] = xValues.map((x, index) => {
    const datum: ChartDatum = { [X_KEY]: x };
    for (const line of series) datum[line.key] = line.values[index];
    return datum;
  });
  const domain = niceDomain(series.flatMap((line) => line.values));

  const renderTooltip = ({ active, payload, activeIndex }: TooltipContentProps) => {
    if (!active || payload.length === 0 || activeIndex == null) return null;
    return (
      <div className="rounded-lg border border-border bg-surface-dark px-3 py-2 shadow-lg flex flex-col gap-1">
        <div className="text-xs text-foreground-muted">{describePoint(Number(activeIndex))}</div>
        {series.map((line) => (
          <div key={line.key} className="flex items-center gap-2 text-sm">
            <span aria-hidden="true" className="h-0.5 w-3 rounded-full" style={{ backgroundColor: line.color }} />
            <span className="text-foreground">{line.label}</span>
            <span className="ml-auto pl-4 font-bold text-foreground-strong tabular-nums">
              {formatValue(line.values[Number(activeIndex)])}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div role="group" aria-label={ariaLabel} className={cn(onPointClick && 'cursor-pointer', className)}>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart
          data={data}
          margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
          onClick={(state) => {
            if (onPointClick && state.activeTooltipIndex != null) onPointClick(Number(state.activeTooltipIndex));
          }}
        >
          <CartesianGrid vertical={false} stroke="var(--color-border-subtle)" />
          <XAxis
            dataKey={X_KEY}
            type="number"
            domain={[xValues[0], xValues[xValues.length - 1]]}
            allowDecimals={false}
            tick={AXIS_TICK}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[domain.min, domain.max]}
            ticks={[...domain.ticks]}
            tickFormatter={formatValue}
            tick={AXIS_TICK}
            axisLine={false}
            tickLine={false}
            width={80}
          />
          <ReferenceLine y={0} stroke="var(--color-border)" />
          <Tooltip
            content={renderTooltip}
            cursor={{ stroke: 'var(--color-foreground-muted)', strokeWidth: 1 }}
            isAnimationActive={false}
          />
          {series.map((line) => (
            <Line
              key={line.key}
              dataKey={line.key}
              type="linear"
              stroke={line.color}
              strokeWidth={1.5}
              strokeLinejoin="round"
              strokeLinecap="round"
              dot={false}
              activeDot={{ r: 4, fill: line.color, stroke: 'var(--color-surface)', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
