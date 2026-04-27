import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ open, onClose }: HowToPlayModalProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/10 bg-command p-6 shadow-panel"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full border border-white/10 p-2 text-ash transition hover:border-white/20 hover:text-white"
              aria-label="Close How to Play modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-6 pr-8">
              <div>
                <h2 className="font-display text-3xl font-bold uppercase tracking-[0.12em] text-white">
                  How To Play
                </h2>
                <p className="mt-3 text-sm leading-7 text-ash">
                  Colonel Blotto is a simultaneous allocation game: you and your opponent both
                  split a fixed troop budget across several battlefields, and whoever commits more
                  to a battlefield wins its strategic value.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <InfoBlock
                  title="Your Objective"
                  body="Allocate exactly 100 troops across six fronts. High-value locations matter more, but predictable concentration can be exploited."
                />
                <InfoBlock
                  title="Scoring"
                  body="Win a battlefield by committing more troops. Ties split the value equally, so narrow edges can still be efficient."
                />
                <InfoBlock
                  title="Mixed Strategy"
                  body="A Nash equilibrium in Blotto is typically mixed, meaning strong play randomizes over many allocations so opponents cannot target a fixed weakness."
                />
                <InfoBlock
                  title="Why Bots Differ"
                  body="Greedy bots punish underinvestment at the top, focused bots force you to think about sacrifice, adaptive bots counter habits, and equilibrium bots are built to stay slippery."
                />
              </div>

              <div className="rounded-[1.5rem] border border-olive/20 bg-olive/10 p-5 text-sm leading-7 text-ash">
                Practical lesson: there is rarely one perfect static troop split. Good Blotto play
                balances value, deception, and diversification, which is why the simulator lets you
                compare against several strategic doctrines and a tournament mode.
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function InfoBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
      <div className="font-display text-lg uppercase tracking-[0.1em] text-white">{title}</div>
      <p className="mt-2 text-sm leading-7 text-ash">{body}</p>
    </div>
  );
}
