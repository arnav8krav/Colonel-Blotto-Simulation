import { battlefields, TROOP_BUDGET } from '../data/battlefields';
import type {
  Allocation,
  BattlefieldResult,
  BotStrategy,
  MatchRecord,
  TournamentSummary,
} from '../types';

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const shuffle = <T,>(items: T[]): T[] => {
  const clone = [...items];
  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }
  return clone;
};

export const formatStrategyLabel = (strategy: BotStrategy): string =>
  ({
    'uniform-random': 'Uniform Random',
    'pure-greedy': 'Pure Greedy',
    'focused-assault': 'Focused Assault',
    'adaptive-best-response': 'Adaptive Best-Response',
    'near-optimal-equilibrium': 'Near-Optimal Equilibrium',
  })[strategy];

export const getTroopsUsed = (allocation: Allocation): number => sum(allocation);

export const getTroopsRemaining = (allocation: Allocation): number => TROOP_BUDGET - getTroopsUsed(allocation);

export const normalizeAllocation = (allocation: Allocation): Allocation => {
  const clone = allocation.map((value) => Math.max(0, Math.floor(value)));
  let total = sum(clone);
  let cursor = 0;

  if (total === TROOP_BUDGET) {
    return clone;
  }

  const order = shuffle([...clone.keys()]);

  while (total < TROOP_BUDGET) {
    const index = order[cursor % order.length];
    clone[index] += 1;
    total += 1;
    cursor += 1;
  }

  while (total > TROOP_BUDGET) {
    const index = order[cursor % order.length];
    if (clone[index] > 0) {
      clone[index] -= 1;
      total -= 1;
    }
    cursor += 1;
  }

  return clone;
};

const randomComposition = (weights?: number[]): Allocation => {
  const allocation = new Array(battlefields.length).fill(0);
  const normalizedWeights =
    weights && weights.length === battlefields.length
      ? weights
      : battlefields.map(() => 1);
  const totalWeight = sum(normalizedWeights);

  for (let troop = 0; troop < TROOP_BUDGET; troop += 1) {
    let roll = Math.random() * totalWeight;
    let chosenIndex = normalizedWeights.length - 1;

    for (let index = 0; index < normalizedWeights.length; index += 1) {
      roll -= normalizedWeights[index];
      if (roll <= 0) {
        chosenIndex = index;
        break;
      }
    }

    allocation[chosenIndex] += 1;
  }

  return allocation;
};

const createPureGreedyAllocation = (): Allocation => {
  const greedyBase = [42, 28, 15, 9, 4, 2];
  return normalizeAllocation(greedyBase);
};

const createFocusedAssaultAllocation = (): Allocation => {
  const patterns: Allocation[] = [
    [50, 30, 10, 5, 3, 2],
    [38, 34, 18, 6, 2, 2],
    [15, 15, 38, 24, 5, 3],
  ];
  return normalizeAllocation(patterns[Math.floor(Math.random() * patterns.length)]);
};

const createAdaptiveBestResponseAllocation = (history: Allocation[]): Allocation => {
  if (history.length === 0) {
    return randomComposition(battlefields.map((field) => field.value));
  }

  const recentHistory = history.slice(-3);
  const averageAllocation = battlefields.map((_, index) =>
    recentHistory.reduce((total, allocation) => total + allocation[index], 0) / recentHistory.length,
  );

  const valuePressure = battlefields.map((field) => field.value / 4);
  const counterAllocation = averageAllocation.map((value, index) =>
    Math.max(0, Math.round(value + valuePressure[index])),
  );

  const emphasizedIndices = [...battlefields.keys()]
    .sort((left, right) => averageAllocation[right] - averageAllocation[left])
    .slice(0, 2);

  emphasizedIndices.forEach((index) => {
    counterAllocation[index] += 6;
  });

  return normalizeAllocation(counterAllocation);
};

const createNearOptimalAllocation = (): Allocation => {
  const anchorDistributions: Allocation[] = [
    [24, 21, 18, 16, 12, 9],
    [30, 20, 15, 13, 12, 10],
    [26, 17, 19, 14, 13, 11],
    [23, 20, 17, 15, 14, 11],
  ];
  const selected = [...anchorDistributions[Math.floor(Math.random() * anchorDistributions.length)]];
  const volatileIndices = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4);

  volatileIndices.forEach((index) => {
    selected[index] += Math.floor(Math.random() * 7) - 3;
  });

  return normalizeAllocation(selected);
};

export const generateBotAllocation = (
  strategy: BotStrategy,
  playerHistory: Allocation[],
): Allocation => {
  switch (strategy) {
    case 'uniform-random':
      return randomComposition();
    case 'pure-greedy':
      return createPureGreedyAllocation();
    case 'focused-assault':
      return createFocusedAssaultAllocation();
    case 'adaptive-best-response':
      return createAdaptiveBestResponseAllocation(playerHistory);
    case 'near-optimal-equilibrium':
      return createNearOptimalAllocation();
    default:
      return randomComposition();
  }
};

export const resolveBattle = (
  playerAllocation: Allocation,
  botAllocation: Allocation,
): Omit<MatchRecord, 'id' | 'botStrategy' | 'playedAt'> => {
  const results: BattlefieldResult[] = battlefields.map((battlefield, index) => {
    const playerTroops = playerAllocation[index];
    const botTroops = botAllocation[index];

    if (playerTroops > botTroops) {
      return {
        battlefieldId: battlefield.id,
        playerTroops,
        botTroops,
        playerPoints: battlefield.value,
        botPoints: 0,
        outcome: 'player',
      };
    }

    if (botTroops > playerTroops) {
      return {
        battlefieldId: battlefield.id,
        playerTroops,
        botTroops,
        playerPoints: 0,
        botPoints: battlefield.value,
        outcome: 'bot',
      };
    }

    return {
      battlefieldId: battlefield.id,
      playerTroops,
      botTroops,
      playerPoints: battlefield.value / 2,
      botPoints: battlefield.value / 2,
      outcome: 'tie',
    };
  });

  const playerScore = results.reduce((total, result) => total + result.playerPoints, 0);
  const botScore = results.reduce((total, result) => total + result.botPoints, 0);

  return {
    playerAllocation,
    botAllocation,
    results,
    playerScore,
    botScore,
    winner: playerScore === botScore ? 'draw' : playerScore > botScore ? 'player' : 'bot',
  };
};

export const createMatchRecord = (
  playerAllocation: Allocation,
  botAllocation: Allocation,
  botStrategy: BotStrategy,
): MatchRecord => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  botStrategy,
  playedAt: new Date().toLocaleString(),
  ...resolveBattle(playerAllocation, botAllocation),
});

export const runTournament = (
  playerAllocation: Allocation,
  strategy: BotStrategy,
  playerHistory: Allocation[],
  matches = 10,
): { matches: MatchRecord[]; summary: TournamentSummary } => {
  const results: MatchRecord[] = [];
  const adaptiveHistory = [...playerHistory];

  for (let round = 0; round < matches; round += 1) {
    const botAllocation = generateBotAllocation(strategy, adaptiveHistory);
    const match = createMatchRecord(playerAllocation, botAllocation, strategy);
    results.push(match);
    adaptiveHistory.push(playerAllocation);
  }

  const totalMatches = results.length;
  const playerWins = results.filter((match) => match.winner === 'player').length;
  const botWins = results.filter((match) => match.winner === 'bot').length;
  const draws = results.filter((match) => match.winner === 'draw').length;

  return {
    matches: results,
    summary: {
      totalMatches,
      playerWins,
      botWins,
      draws,
      averagePlayerScore:
        results.reduce((total, match) => total + match.playerScore, 0) / totalMatches,
      averageBotScore:
        results.reduce((total, match) => total + match.botScore, 0) / totalMatches,
    },
  };
};
