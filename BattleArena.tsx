import { motion } from 'framer-motion';
import { battlefields } from '../data/battlefields';
import type { MatchRecord } from '../types';

interface BattleArenaProps {
  match: MatchRecord | null;
}

export function BattleArena({ match }: BattleArenaProps) {
  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold uppercase tracking-[0.12em] text-white">
            Battle Arena
          </h2>
          <p className="mt-1 text-sm text-ash">
            Troop bars reveal both fronts and battlefield outcomes after deployment.
          </p>
        </div>
      </div>

      {!match ? (
        <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center text-sm leading-7 text-ash">
          Your war room is standing by. Lock in 100 troops and launch a deployment to reveal the
          contested front lines.
        </div>
      ) : (
        <div className="space-y-4">
          {battlefields.map((battlefield, index) => {
            const result = match.results[index];
            const total = Math.max(result.playerTroops, result.botTroops, 1);
            const playerWidth = (result.playerTroops / total) * 100;
            const botWidth = (result.botTroops / total) * 100;
            const outcomeStyles = {
              player: 'border-olive/30 bg-olive/10',
              bot: 'border-ember/30 bg-ember/10',
              tie: 'border-sand/30 bg-sand/10',
            }[result.outcome];

            return (
              <motion.div
                key={battlefield.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className={`rounded-[1.5rem] border p-4 ${outcomeStyles}`}
              >
                <div className="mb-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="font-display text-lg uppercase tracking-[0.12em] text-white">
                      {battlefield.name}
                    </div>
                    <div className="text-xs uppercase tracking-[0.24em] text-ash">
                      Strategic value {battlefield.value}
                    </div>
                  </div>
                  <OutcomeBadge outcome={result.outcome} />
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl bg-bunker/70 p-4">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold text-white">Your Forces</span>
                      <span className="text-olive">{result.playerTroops} troops</span>
                    </div>
                    <div className="h-4 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${playerWidth}%` }}
                        transition={{ duration: 0.7, delay: index * 0.08 }}
                        className="h-full rounded-full bg-[linear-gradient(90deg,#4e6642,#a5ce7c)]"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-bunker/70 p-4">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold text-white">Enemy Forces</span>
                      <span className="text-ember">{result.botTroops} troops</span>
                    </div>
                    <div className="h-4 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${botWidth}%` }}
                        transition={{ duration: 0.7, delay: index * 0.08 + 0.1 }}
                        className="h-full rounded-full bg-[linear-gradient(90deg,#7d2d26,#ff7a63)]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function OutcomeBadge({ outcome }: { outcome: 'player' | 'bot' | 'tie' }) {
  const label =
    outcome === 'player' ? 'Sector Secured' : outcome === 'bot' ? 'Sector Lost' : 'Contested';
  const classes = {
    player: 'border-olive/40 bg-olive/15 text-olive',
    bot: 'border-ember/40 bg-ember/15 text-ember',
    tie: 'border-sand/40 bg-sand/15 text-sand',
  }[outcome];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${classes}`}
    >
      {label}
    </span>
  );
}
