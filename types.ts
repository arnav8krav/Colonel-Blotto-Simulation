export type Allocation = number[];

export type BotStrategy =
  | 'uniform-random'
  | 'pure-greedy'
  | 'focused-assault'
  | 'adaptive-best-response'
  | 'near-optimal-equilibrium';

export interface Battlefield {
  id: number;
  name: string;
  value: number;
  description: string;
}

export interface BattlefieldResult {
  battlefieldId: number;
  playerTroops: number;
  botTroops: number;
  playerPoints: number;
  botPoints: number;
  outcome: 'player' | 'bot' | 'tie';
}

export interface MatchRecord {
  id: string;
  botStrategy: BotStrategy;
  playerAllocation: Allocation;
  botAllocation: Allocation;
  results: BattlefieldResult[];
  playerScore: number;
  botScore: number;
  winner: 'player' | 'bot' | 'draw';
  playedAt: string;
}

export interface TournamentSummary {
  totalMatches: number;
  playerWins: number;
  botWins: number;
  draws: number;
  averagePlayerScore: number;
  averageBotScore: number;
}
