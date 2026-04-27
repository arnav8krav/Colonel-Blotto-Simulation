import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BattlefieldAllocators } from './components/BattlefieldAllocators';
import { BattleArena } from './components/BattleArena';
import { BotSelector } from './components/BotSelector';
import { Header } from './components/Header';
import { History } from './components/History';
import { HowToPlayModal } from './components/HowToPlayModal';
import { ResultsPanel } from './components/ResultsPanel';
import { initialAllocation, TROOP_BUDGET } from './data/battlefields';
import type { Allocation, BotStrategy, MatchRecord } from './types';
import {
  createMatchRecord,
  generateBotAllocation,
  getTroopsUsed,
  runTournament,
} from './utils/game';

const TournamentPanel = lazy(() =>
  import('./components/TournamentPanel').then((module) => ({
    default: module.TournamentPanel,
  })),
);

function App() {
  const [allocation, setAllocation] = useState<Allocation>(initialAllocation);
  const [selectedBot, setSelectedBot] = useState<BotStrategy>('uniform-random');
  const [currentMatch, setCurrentMatch] = useState<MatchRecord | null>(null);
  const [history, setHistory] = useState<MatchRecord[]>([]);
  const [playerHistory, setPlayerHistory] = useState<Allocation[]>([]);
  const [lastTournament, setLastTournament] = useState<{
    matches: MatchRecord[];
    summary: ReturnType<typeof runTournament>['summary'];
  } | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);

  const troopsUsed = useMemo(() => getTroopsUsed(allocation), [allocation]);
  const canDeploy = troopsUsed === TROOP_BUDGET;

  const handleAllocationChange = useCallback((index: number, value: number) => {
    setAllocation((current) => {
      const next = [...current];
      next[index] = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
      return next;
    });
  }, []);

  const handleDeploy = useCallback(() => {
    if (!canDeploy) {
      return;
    }

    const playerMove = [...allocation];
    const botMove = generateBotAllocation(selectedBot, playerHistory);
    const match = createMatchRecord(playerMove, botMove, selectedBot);

    setCurrentMatch(match);
    setHistory((current) => [match, ...current].slice(0, 5));
    setPlayerHistory((current) => [...current, playerMove]);
  }, [allocation, canDeploy, playerHistory, selectedBot]);

  const handleTournament = useCallback(() => {
    if (!canDeploy) {
      return;
    }

    const tournament = runTournament(allocation, selectedBot, playerHistory, 10);
    setLastTournament(tournament);
  }, [allocation, canDeploy, playerHistory, selectedBot]);

  const handleReset = useCallback(() => {
    setAllocation([...initialAllocation]);
    setSelectedBot('uniform-random');
    setCurrentMatch(null);
    setHistory([]);
    setPlayerHistory([]);
    setLastTournament(null);
    setHelpOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-bunker text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_30%),linear-gradient(135deg,rgba(122,155,98,0.1),transparent_35%),linear-gradient(315deg,rgba(255,107,87,0.12),transparent_40%)]" />
      <div className="fixed inset-0 bg-grid bg-[size:42px_42px] opacity-[0.07]" />
      <div className="fixed inset-0 bg-[url('https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-[0.08] mix-blend-lighten" />

      <main className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8 xl:px-8">
        <Header onOpenHelp={() => setHelpOpen(true)} onReset={handleReset} />

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <BattlefieldAllocators
              allocation={allocation}
              onAllocationChange={handleAllocationChange}
            />

            <div className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
              <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <BotSelector value={selectedBot} onChange={setSelectedBot} />
                <div className="rounded-[1.5rem] border border-white/10 bg-bunker/60 p-5 lg:min-w-[280px]">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-ash">
                    Deployment Readiness
                  </div>
                  <div className="mt-3 text-4xl font-bold text-white">{troopsUsed}/100</div>
                  <p className="mt-2 text-sm leading-7 text-ash">
                    Your allocation must equal exactly 100 troops before the campaign begins.
                  </p>
                  <button
                    type="button"
                    onClick={handleDeploy}
                    disabled={!canDeploy}
                    className="mt-5 w-full rounded-full border border-olive/40 bg-[linear-gradient(90deg,#5e7f49,#93bc6a)] px-5 py-4 font-display text-lg font-semibold uppercase tracking-[0.2em] text-bunker transition hover:brightness-110 disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-white/10 disabled:text-ash"
                  >
                    Deploy Troops
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <motion.div layout>
              <ResultsPanel match={currentMatch} />
            </motion.div>
            <BattleArena match={currentMatch} />
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <Suspense fallback={<PanelSkeleton title="Tournament Loading" />}>
            <TournamentPanel
              lastTournament={lastTournament}
              onRunTournament={handleTournament}
              disabled={!canDeploy}
            />
          </Suspense>
          <History matches={history} />
        </div>
      </main>

      <HowToPlayModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}

function PanelSkeleton({ title }: { title: string }) {
  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-ash">{title}</div>
      <div className="mt-4 h-40 animate-pulse rounded-[1.5rem] bg-white/[0.04]" />
    </section>
  );
}

export default App;
