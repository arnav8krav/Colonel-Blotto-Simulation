import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, History as HistoryIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { battlefields } from '../data/battlefields';
import type { MatchRecord } from '../types';
import { formatStrategyLabel } from '../utils/game';

interface HistoryProps {
  matches: MatchRecord[];
}

export function History({ matches }: HistoryProps) {
  const [openId, setOpenId] = useState<string | null>(matches[0]?.id ?? null);

  useEffect(() => {
    if (matches[0]?.id) {
      setOpenId(matches[0].id);
    }
  }, [matches]);

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-white/5 p-3 text-white">
          <HistoryIcon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold uppercase tracking-[0.12em] text-white">
            Last 5 Matches
          </h2>
          <p className="text-sm text-ash">
            Review previous campaigns to spot repeat patterns and exploitable habits.
          </p>
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center text-sm leading-7 text-ash">
          No campaign history yet. Your last five battles will appear here as collapsible reports.
        </div>
      ) : (
        <div className="space-y-3">
          {matches.map((match) => {
            const open = openId === match.id;
            return (
              <div key={match.id} className="overflow-hidden rounded-[1.5rem] border border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : match.id)}
                  className="flex w-full items-center justify-between gap-4 bg-white/[0.03] px-4 py-4 text-left transition hover:bg-white/[0.05]"
                >
                  <div className="space-y-1">
                    <div className="font-semibold text-white">
                      {match.winner === 'draw'
                        ? 'Draw'
                        : match.winner === 'player'
                          ? 'Victory'
                          : 'Defeat'}{' '}
                      vs {formatStrategyLabel(match.botStrategy)}
                    </div>
                    <div className="text-xs uppercase tracking-[0.22em] text-ash">{match.playedAt}</div>
                  </div>
                  {open ? (
                    <ChevronUp className="h-5 w-5 text-ash" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-ash" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 bg-bunker/60 p-4">
                        {battlefields.map((battlefield, index) => (
                          <div
                            key={battlefield.id}
                            className="grid gap-2 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm md:grid-cols-[1.1fr_1fr_1fr_0.8fr]"
                          >
                            <div className="text-white">{battlefield.name}</div>
                            <div className="text-ash">
                              You: <span className="font-semibold text-white">{match.playerAllocation[index]}</span>
                            </div>
                            <div className="text-ash">
                              Bot: <span className="font-semibold text-white">{match.botAllocation[index]}</span>
                            </div>
                            <div className="text-right font-semibold text-white">
                              {match.results[index].outcome === 'player'
                                ? 'Won'
                                : match.results[index].outcome === 'bot'
                                  ? 'Lost'
                                  : 'Tie'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
