# Blotto Wars: Game Theory War Simulator

Blotto Wars is a dark, military-themed single-page strategy simulator inspired by the classic Colonel Blotto game from game theory. You deploy a fixed budget of 100 troops across six battlefields, face off against a range of bot doctrines, inspect battlefield-by-battlefield payoffs, and stress test your strategy in a quick 10-match tournament mode.

## What makes it interesting

- Six asymmetrical battlefields with strategic values from 30 down to 5.
- Five bot archetypes, from chaotic mixed play to adaptive counter-strategy.
- Animated battle reveal with side-by-side troop bars and battlefield outcomes.
- Battle report payoff table and rolling history of the last five matches.
- Tournament mode with Recharts win-rate visualization.
- In-app explanation modal covering Colonel Blotto, mixed strategies, and Nash equilibrium intuition.

## Game theory background

Colonel Blotto is a simultaneous resource-allocation game. Two players distribute the same finite budget across multiple objectives, and each objective is won by the side that commits more resources. The strategic depth comes from the fact that overcommitting to one objective weakens the others, and predictable allocations can be exploited by an informed opponent.

In many versions of Blotto, strong play is not a single static allocation but a mixed strategy: you randomize across several plausible deployments so your opponent cannot easily best-respond to a repeated pattern. That is why this project includes both predictable bots and more diversified heuristics such as the Near-Optimal Equilibrium bot.

## Bot roster

- `Uniform Random`: Fully mixed troop allocation with equal battlefield weighting.
- `Pure Greedy`: Heavy overcommitment to the highest-value objectives.
- `Focused Assault`: Concentrates force on a small number of fronts.
- `Adaptive Best-Response`: Tracks the player’s last three moves and counters empirical tendencies.
- `Near-Optimal Equilibrium`: Uses a diversified weighted heuristic to stay harder to exploit.

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL printed in your terminal.

## Build for production

```bash
npm run build
```

## Project structure

```text
src/
  components/
    BattleArena.tsx
    BattlefieldAllocators.tsx
    BotSelector.tsx
    Header.tsx
    History.tsx
    HowToPlayModal.tsx
    ResultsPanel.tsx
    TournamentPanel.tsx
  data/
    battlefields.ts
  utils/
    game.ts
  App.tsx
  index.css
  main.tsx
```

## Screenshot guide

- Hero command center: glowing military dashboard with tactical background and campaign controls.
- Allocation screen: battlefield cards with sliders, stepper controls, live troop totals, and deployment readiness.
- Battle reveal: animated green vs red troop bars with sector win badges.
- Tournament mode: compact win-stat summary and outcome bar chart.
- History panel: collapsible after-action reports for the last five battles.

## Notes for extension

- Add local persistence with `localStorage` for campaign history and preferred bot.
- Expand tournament mode into full round-robin player strategy presets.
- Add sound effects and richer battlefield micro-animations.
- Introduce alternate scoring rules or stochastic battlefield values for classroom demos.
