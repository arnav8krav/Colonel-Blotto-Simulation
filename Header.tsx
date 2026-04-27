import { HelpCircle, RotateCcw, Swords } from 'lucide-react';

interface HeaderProps {
  onOpenHelp: () => void;
  onReset: () => void;
}

export function Header({ onOpenHelp, onReset }: HeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-command/85 p-6 shadow-panel backdrop-blur xl:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,107,87,0.22),transparent_35%),radial-gradient(circle_at_left,rgba(122,155,98,0.18),transparent_40%)]" />
      <div className="absolute inset-0 bg-grid bg-[size:32px_32px] opacity-15" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-olive/40 bg-olive/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-olive">
            <Swords className="h-4 w-4" />
            Strategic Command Interface
          </div>
          <div className="space-y-3">
            <h1 className="font-display text-4xl font-bold uppercase tracking-[0.16em] text-white md:text-5xl">
              Blotto Wars
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-ash md:text-base">
              Deploy 100 troops across six critical battlefields, outmaneuver specialist AI
              commanders, and learn why mixed strategies dominate predictable play in Colonel
              Blotto.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-olive/50 hover:bg-white/10"
          >
            <HelpCircle className="h-4 w-4" />
            How To Play
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-5 py-3 text-sm font-semibold text-ember transition hover:bg-ember/20"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Campaign
          </button>
        </div>
      </div>
    </header>
  );
}
