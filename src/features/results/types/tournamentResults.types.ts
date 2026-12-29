export interface TournamentResultsSummary {
  readonly tournaments: number;
  readonly totalPrize: number;
  readonly netProfit: number;
  readonly roi: number | null;
  readonly itmPercentage: number | null;
  readonly wins: number;
  readonly averageNetProfit: number | null;
}

export interface TournamentResultsPoint {
  readonly tournamentNumber: number;
  readonly sessionId: string;
  readonly sessionExternalId: string;
  readonly startTime: string;
  readonly netProfit: number;
  readonly cumulativeNetProfit: number;
}

export interface BuyInResults extends TournamentResultsSummary {
  readonly buyIn: number;
}

export interface TournamentResults extends TournamentResultsSummary {
  readonly totalBuyIn: number;
  readonly points: readonly TournamentResultsPoint[];
  readonly byBuyIn: readonly BuyInResults[];
}
