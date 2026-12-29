export type PokerSite = 'POKERSTARS';

export interface PlayerAccount {
  readonly site: PokerSite;
  readonly heroName: string;
  readonly sessions: number;
  readonly hands: number;
}
