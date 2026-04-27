import type { Battlefield } from '../types';

export const TROOP_BUDGET = 100;

export const battlefields: Battlefield[] = [
  { id: 1, name: 'Capital', value: 30, description: 'Seat of government and symbolic victory prize.' },
  { id: 2, name: 'Supply Depot', value: 20, description: 'The logistics backbone that keeps the campaign alive.' },
  { id: 3, name: 'Airfield', value: 15, description: 'Rapid projection and aerial control over the warzone.' },
  { id: 4, name: 'Bridge', value: 12, description: 'Crossing point that controls movement and tempo.' },
  { id: 5, name: 'Outpost A', value: 8, description: 'Forward observation and flank pressure.' },
  { id: 6, name: 'Outpost B', value: 5, description: 'Low-value but still decisive in tight scorelines.' },
];

export const initialAllocation = new Array(battlefields.length).fill(0);
