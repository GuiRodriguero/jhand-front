import { useTranslation } from 'react-i18next';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandFigure } from '@/components/ui/figure/JHandFigure';
import { formatPercentage } from '@/lib/format';
import { HERO_STATS, type HeroStats } from '@/lib/heroStats';

interface HeroStatsCardProps {
  readonly stats?: HeroStats;
}

export function HeroStatsCard({ stats }: HeroStatsCardProps) {
  const { t } = useTranslation();

  return (
    <JHandCard>
      <dl className="grid grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-5 xl:grid-cols-10">
        {HERO_STATS.map((stat) => (
          <JHandFigure
            key={stat}
            label={t(`heroStats.${stat}`)}
            value={formatPercentage(stats?.[`${stat}Percentage`] ?? null)}
            size="sm"
          />
        ))}
      </dl>
    </JHandCard>
  );
}
