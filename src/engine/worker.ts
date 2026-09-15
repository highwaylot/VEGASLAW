// Runs inside a Web Worker. Player law code executes here, isolated from the
// main thread — if it infinite-loops or throws, only this worker dies.

export type Vessel = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

type TickMessage = {
  type: 'tick';
  code: string;
  vessels: Vessel[];
  bounds: number;
};

type ResultMessage =
  | { type: 'ok'; vessels: Vessel[] }
  | { type: 'error'; message: string };

self.onmessage = (e: MessageEvent<TickMessage>) => {
  const { code, vessels, bounds } = e.data;

  try {
    // eslint-disable-next-line no-new-func
    const move = new Function('vessel', 'world', code) as (
      vessel: Vessel,
      world: { bounds: number }
    ) => void;

    const world = { bounds };
    for (const vessel of vessels) {
      move(vessel, world);
    }

    const reply: ResultMessage = { type: 'ok', vessels };
    (self as unknown as Worker).postMessage(reply);
  } catch (err) {
    const reply: ResultMessage = {
      type: 'error',
      message: err instanceof Error ? err.message : String(err),
    };
    (self as unknown as Worker).postMessage(reply);
  }
};
