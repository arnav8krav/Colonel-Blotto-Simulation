import { BarChart3, Trophy } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { MatchRecord, TournamentSummary } from '../types';

interface TournamentPanelProps {
  lastTournament: { matches: MatchRecord[]; summary: TournamentSummary } | null;
  onRunTournament: () => void;
  disabled: boolean;
}

export function TournamentPanel({
  lastTournament,
  onRunTournament,
  disabled,
}: TournamentPanelProps) {
  const chartData = lastTournament
    ? [
        { name: 'Player Wins', value: lastTournament.summary.playerWins, fill: '#9fca79' },
        { name: 'Bot Wins', value: lastTournament.summary.botWins, fill: '#ff7a63' },
        { name: 'Draws', value: lastTournament.summary.draws, fill: '#dcc99c' },
      ]
    : [];

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-command/80 p-5 shadow-panel backdrop-blur">
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-sand/10 p-3 text-sand">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold uppercase tracking-[0.12em] text-white">
              10-Match Tournament
            </h2>
            <p className="text-sm text-ash">
              Stress test your current deployment plan across multiple clashes.
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={disabled}
          onClick={onRunTournament}
          className="rounded-full border border-sand/40 bg-sand/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-sand transition enabled:hover:bg-sand/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Play 10 Matches
        </button>
      </div>

      {!lastTournament ? (
        <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center text-sm leading-7 text-ash">
          Run a tournament once your current troop allocation totals 100 to see win rate and
          average score performance.
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <TournamentMetric label="Player Wins" value={String(lastTournament.summary.playerWins)} />
            <TournamentMetric label="Bot Wins" value={String(lastTournament.summary.botWins)} />
            <TournamentMetric label="Draws" value={String(lastTournament.summary.draws)} />
            <TournamentMetric
              label="Player Avg Score"
              value={lastTournament.summary.averagePlayerScore.toFixed(1)}
            />
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-bunker/70 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-ash">
              <BarChart3 className="h-4 w-4" />
              Tournament outcome breakdown
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: '#b9c5b1', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#b9c5b1', fontSize: 12 }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#0d1c16',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '16px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function TournamentMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-4">
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-ash">{label}</div>
      <div className="mt-2 font-display text-2xl uppercase tracking-[0.08em] text-white">
        {value}
      </div>
    </div>
  );
}
