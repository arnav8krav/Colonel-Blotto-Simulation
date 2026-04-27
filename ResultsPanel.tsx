import { motion } from 'framer-motion';
import { Award, BarChart3 } from 'lucide-react';
import { battlefields } from '../data/battlefields';
import type { MatchRecord } from '../types';
import { formatStrategyLabel } from '../utils/game';

interface ResultsPanelProps {
  match: MatchRecord | null;
}

export function ResultsPanel({ match }: ResultsPanelProps) {
  const winnerLabel = !match
    ? 'Awaiting battle'
    : match.winner === 'draw'
      ? 'Draw'
      : match.winner === 'player'
        ? 'Player Victory'
        : 'Bot Victory';

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-ember/10 p-3 text-ember">
          <Award className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold uppercase tracking-[0.12em] text-white">
            Battle Report
          </h2>
          <p className="text-sm text-ash">Detailed payoff accounting from the last clash.</p>
        </div>
      </div>

      {!match ? (
        <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center text-sm leading-7 text-ash">
          Once a match resolves, you’ll see battlefield-by-battlefield payoffs, total score, and
          the final victor here.
        </div>
      ) : (
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-4 md:grid-cols-3"
          >
            <ReportMetric label="Outcome" value={winnerLabel} emphasis />
            <ReportMetric label="Your Score" value={match.playerScore.toFixed(1)} />
            <ReportMetric label="Bot Score" value={match.botScore.toFixed(1)} />
          </motion.div>

          <div className="rounded-[1.5rem] border border-white/10 bg-bunker/70 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-ash">
              <BarChart3 className="h-4 w-4" />
              Opponent doctrine: {formatStrategyLabel(match.botStrategy)}
            </div>
            <div className="space-y-3">
              {match.results.map((result) => {
                const battlefield = battlefields.find((field) => field.id === result.battlefieldId)!;
                return (
                  <div
                    key={result.battlefieldId}
                    className="grid gap-2 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm md:grid-cols-[1.2fr_1fr_1fr_0.8fr]"
                  >
                    <div>
                      <div className="font-semibold text-white">{battlefield.name}</div>
                      <div className="text-xs uppercase tracking-[0.2em] text-ash">
                        Value {battlefield.value}
                      </div>
                    </div>
                    <div className="text-ash">
                      Player payoff: <span className="font-semibold text-white">{result.playerPoints}</span>
                    </div>
                    <div className="text-ash">
                      Bot payoff: <span className="font-semibold text-white">{result.botPoints}</span>
                    </div>
                    <div className="font-semibold text-right text-white">
                      {result.outcome === 'tie'
                        ? 'Split'
                        : result.outcome === 'player'
                          ? 'Won'
                          : 'Lost'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ReportMetric({
  label,
  value,
  emphasis = false,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={`rounded-[1.5rem] border p-4 ${
        emphasis
          ? 'border-olive/30 bg-olive/10 shadow-glow'
          : 'border-white/10 bg-white/[0.03]'
      }`}
    >
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-ash">{label}</div>
      <div className="mt-2 font-display text-2xl uppercase tracking-[0.08em] text-white">
        {value}
      </div>
    </div>
  );
}
