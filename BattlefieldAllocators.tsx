import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { battlefields, TROOP_BUDGET } from '../data/battlefields';
import type { Allocation } from '../types';
import { getTroopsRemaining, getTroopsUsed } from '../utils/game';

interface BattlefieldAllocatorsProps {
  allocation: Allocation;
  onAllocationChange: (index: number, value: number) => void;
}

export function BattlefieldAllocators({
  allocation,
  onAllocationChange,
}: BattlefieldAllocatorsProps) {
  const totalUsed = getTroopsUsed(allocation);
  const remaining = getTroopsRemaining(allocation);
  const valid = totalUsed === TROOP_BUDGET;

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold uppercase tracking-[0.12em] text-white">
            Troop Allocation
          </h2>
          <p className="mt-1 text-sm text-ash">
            Assign exact integer troop counts. The deployment button unlocks only at 100.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatusCard label="Used" value={totalUsed} tone="olive" />
          <StatusCard label="Remaining" value={remaining} tone={remaining < 0 ? 'ember' : 'sand'} />
          <StatusCard label="Status" value={valid ? 'Ready' : 'Adjust'} tone={valid ? 'olive' : 'ember'} />
        </div>
      </div>

      <div className="space-y-4">
        {battlefields.map((battlefield, index) => (
          <motion.div
            key={battlefield.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4"
          >
            <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-olive/30 bg-olive/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-olive">
                    Value {battlefield.value}
                  </span>
                  <span className="font-display text-lg uppercase tracking-[0.12em] text-white">
                    {battlefield.name}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ash">{battlefield.description}</p>
              </div>

              <div className="flex items-center gap-2 self-start rounded-full border border-white/10 bg-bunker px-2 py-2">
                <button
                  type="button"
                  onClick={() => onAllocationChange(index, allocation[index] - 1)}
                  className="rounded-full border border-white/10 p-2 text-ash transition hover:border-olive/50 hover:text-white"
                  aria-label={`Decrease troops on ${battlefield.name}`}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={0}
                  max={TROOP_BUDGET}
                  value={allocation[index]}
                  onChange={(event) => onAllocationChange(index, Number(event.target.value))}
                  className="w-20 rounded-full border border-white/10 bg-command px-4 py-2 text-center text-sm font-semibold text-white outline-none focus:border-olive/60"
                />
                <button
                  type="button"
                  onClick={() => onAllocationChange(index, allocation[index] + 1)}
                  className="rounded-full border border-white/10 p-2 text-ash transition hover:border-olive/50 hover:text-white"
                  aria-label={`Increase troops on ${battlefield.name}`}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="range"
                min={0}
                max={TROOP_BUDGET}
                value={allocation[index]}
                onChange={(event) => onAllocationChange(index, Number(event.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-[#92b274]"
              />
              <div className="h-3 overflow-hidden rounded-full bg-bunker">
                <motion.div
                  animate={{ width: `${(allocation[index] / TROOP_BUDGET) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  className="h-full rounded-full bg-[linear-gradient(90deg,#5f7a4f,#a7c57e)]"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

interface StatusCardProps {
  label: string;
  value: string | number;
  tone: 'olive' | 'ember' | 'sand';
}

function StatusCard({ label, value, tone }: StatusCardProps) {
  const toneClass = {
    olive: 'text-olive border-olive/30 bg-olive/10',
    ember: 'text-ember border-ember/30 bg-ember/10',
    sand: 'text-sand border-sand/30 bg-sand/10',
  }[tone];

  return (
    <div className={`rounded-2xl border px-4 py-3 ${toneClass}`}>
      <div className="text-xs font-semibold uppercase tracking-[0.24em]">{label}</div>
      <div className="mt-2 text-xl font-bold text-white">{value}</div>
    </div>
  );
}
