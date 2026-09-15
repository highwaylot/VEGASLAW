import { useEffect, useRef } from 'react';
import { Window } from './components/Window';
import { EditorPane } from './components/EditorPane';
import { DomainPane } from './components/DomainPane';
import { LogPane } from './components/LogPane';
import { CodexPane } from './components/CodexPane';
import { useStore } from './state/store';
import type { Vessel } from './engine/worker';
import './App.css';

const BOUNDS = 400;
const TICK_MS = 50;

function App() {
  const workerRef = useRef<Worker | null>(null);
  const busyRef = useRef(false);
  const code = useStore((s) => s.code);
  const running = useStore((s) => s.running);
  const vessels = useStore((s) => s.vessels);
  const setVessels = useStore((s) => s.setVessels);
  const pushLog = useStore((s) => s.pushLog);
  const lastErrorRef = useRef<string | null>(null);

  useEffect(() => {
    const worker = new Worker(new URL('./engine/worker.ts', import.meta.url), {
      type: 'module',
    });
    worker.onmessage = (e) => {
      busyRef.current = false;
      if (e.data.type === 'ok') {
        setVessels(e.data.vessels as Vessel[]);
        if (lastErrorRef.current) {
          pushLog('Instability resolved. The law holds.', false);
          lastErrorRef.current = null;
        }
      } else {
        const msg = e.data.message as string;
        if (msg !== lastErrorRef.current) {
          pushLog(`Instability: ${msg}`, true);
          lastErrorRef.current = msg;
        }
      }
    };
    workerRef.current = worker;
    return () => worker.terminate();
  }, [setVessels, pushLog]);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      if (busyRef.current || !workerRef.current) return;
      busyRef.current = true;
      workerRef.current.postMessage({
        type: 'tick',
        code,
        vessels: useStore.getState().vessels,
        bounds: BOUNDS,
      });
    }, TICK_MS);
    return () => clearInterval(interval);
  }, [running, code]);

  return (
    <div className="stage">
      <div className="scanlines" />
      <header className="topbar">
        <span className="dot-live" />
        VEGA'S LAWS — reach: {vessels.length} vessel{vessels.length === 1 ? '' : 's'}
      </header>

      <Window title="EDITOR — law_01_movement.js" x={24} y={64} width={420} height={340}>
        <EditorPane />
      </Window>

      <Window title="DOMAIN — the reach of Vega" x={470} y={64} width={420} height={420}>
        <DomainPane />
      </Window>

      <Window title="INSTABILITY LOG" x={24} y={430} width={420} height={200}>
        <LogPane />
      </Window>

      <Window title="CODEX — written Laws" x={470} y={510} width={420} height={160}>
        <CodexPane />
      </Window>
    </div>
  );
}

export default App;
