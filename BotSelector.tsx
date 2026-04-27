import { Shield } from 'lucide-react';
import type { BotStrategy } from '../types';
import { formatStrategyLabel } from '../utils/game';

const options: { value: BotStrategy; description: string }[] = [
  {
    value: 'uniform-random',
    description: 'Spreads uncertainty with fully mixed troop placement.',
  },
  {
    value: 'pure-greedy',
    description: 'Overcommits to premium objectives and dares you to counter.',
  },
  {
    value: 'focused-assault',
    description: 'Crushes a few fronts hard and abandons the rest.',
  },
  {
    value: 'adaptive-best-response',
    description: 'Studies your last three deployments and aims where you lean.',
  },
  {
    value: 'near-optimal-equilibrium',
    description: 'Uses a diversified heuristic meant to stay hard to exploit.',
  },
];

interface BotSelectorProps {
  value: BotStrategy;
  onChange: (value: BotStrategy) => void;
}

export function BotSelector({ value, onChange }: BotSelectorProps) {
  const activeBot = options.find((option) => option.value === value) ?? options[0];

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-olive/10 p-3 text-olive">
          <Shield className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold uppercase tracking-[0.12em] text-white">
            Opponent Intel
          </h2>
          <p className="text-sm text-ash">Choose which doctrine you want to break.</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-ash" htmlFor="bot-strategy">
          Bot strategy
        </label>
        <select
          id="bot-strategy"
          value={value}
          onChange={(event) => onChange(event.target.value as BotStrategy)}
          className="w-full rounded-2xl border border-white/10 bg-bunker px-4 py-3 text-sm text-white outline-none transition focus:border-olive/60"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {formatStrategyLabel(option.value)}
            </option>
          ))}
        </select>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-ash">
          <div className="mb-2 font-semibold text-white">{formatStrategyLabel(activeBot.value)}</div>
          <p>{activeBot.description}</p>
        </div>
      </div>
    </section>
  );
}
