import { create } from 'zustand';
import type { Vessel } from '../engine/worker';

export type LogEntry = {
  id: number;
  text: string;
  corrupt: boolean;
};

type State = {
  code: string;
  vessels: Vessel[];
  log: LogEntry[];
  running: boolean;
  setCode: (code: string) => void;
  setVessels: (vessels: Vessel[]) => void;
  pushLog: (text: string, corrupt?: boolean) => void;
  setRunning: (running: boolean) => void;
};

const STARTER_LAW = `// LAW_01 — Movement
vessel.x += vessel.vx;
vessel.y += vessel.vy;

if (vessel.x < 0 || vessel.x > world.bounds) {
  vessel.vx = -vessel.vx;
}
if (vessel.y < 0 || vessel.y > world.bounds) {
  vessel.vy = -vessel.vy;
}
`;

let logId = 0;

export const useStore = create<State>((set) => ({
  code: STARTER_LAW,
  vessels: [{ id: 0, x: 200, y: 200, vx: 1.4, vy: 0.9 }],
  log: [{ id: logId++, text: 'Vega has no reach yet. Write LAW_01 and press Run.', corrupt: false }],
  running: false,
  setCode: (code) => set({ code }),
  setVessels: (vessels) => set({ vessels }),
  pushLog: (text, corrupt = false) =>
    set((s) => ({ log: [...s.log, { id: logId++, text, corrupt }].slice(-50) })),
  setRunning: (running) => set({ running }),
}));
