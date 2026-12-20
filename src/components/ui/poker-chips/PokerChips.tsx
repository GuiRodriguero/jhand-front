import { cn } from '@/lib/cn';

export type PokerChipsVariant = 'bet' | 'pot';

const STACKS: Record<PokerChipsVariant, readonly number[]> = {
  bet: [1, 3],
  pot: [4, 6, 3, 2],
};

const CHIP_RADIUS_X = 9;
const CHIP_RADIUS_Y = 3.5;
const CHIP_THICKNESS = 3;
const STACK_SPACING = 15;
const STRIPE_OFFSETS = [-6, -1, 4] as const;

interface PokerChipsProps {
  readonly variant: PokerChipsVariant;
  readonly className?: string;
}

export function PokerChips({ variant, className }: PokerChipsProps) {
  const stacks = STACKS[variant];
  const tallestStack = Math.max(...stacks);
  const width = CHIP_RADIUS_X * 2 + STACK_SPACING * (stacks.length - 1) + 2;
  const height = CHIP_RADIUS_Y * 2 + CHIP_THICKNESS * tallestStack + 2;
  const baseY = height - CHIP_RADIUS_Y - 1;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cn('shrink-0 drop-shadow-sm', className)}
    >
      {stacks.map((chipCount, stackIndex) => {
        const centerX = CHIP_RADIUS_X + 1 + stackIndex * STACK_SPACING;
        return (
          <g key={stackIndex}>
            {Array.from({ length: chipCount }, (_, chipIndex) => {
              const bottomY = baseY - chipIndex * CHIP_THICKNESS;
              const topY = bottomY - CHIP_THICKNESS;
              return (
                <g key={chipIndex}>
                  <ellipse cx={centerX} cy={bottomY} rx={CHIP_RADIUS_X} ry={CHIP_RADIUS_Y} className="fill-chip-edge" />
                  <rect
                    x={centerX - CHIP_RADIUS_X}
                    y={topY}
                    width={CHIP_RADIUS_X * 2}
                    height={CHIP_THICKNESS}
                    className="fill-chip-edge"
                  />
                  {STRIPE_OFFSETS.map((offset) => (
                    <rect
                      key={offset}
                      x={centerX + offset}
                      y={topY + CHIP_RADIUS_Y * 0.6}
                      width={2}
                      height={CHIP_THICKNESS}
                      className="fill-chip-stripe"
                    />
                  ))}
                  <ellipse
                    cx={centerX}
                    cy={topY}
                    rx={CHIP_RADIUS_X}
                    ry={CHIP_RADIUS_Y}
                    className="fill-chip stroke-chip-edge"
                    strokeWidth={0.5}
                  />
                  <ellipse
                    cx={centerX}
                    cy={topY}
                    rx={CHIP_RADIUS_X * 0.65}
                    ry={CHIP_RADIUS_Y * 0.65}
                    fill="none"
                    strokeWidth={0.8}
                    strokeDasharray="2 1.5"
                    className="stroke-chip-stripe"
                  />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
