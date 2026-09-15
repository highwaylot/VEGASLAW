import { useStore } from '../state/store';

export function LogPane() {
  const log = useStore((s) => s.log);

  return (
    <div className="log-pane">
      {log.map((entry) => (
        <div key={entry.id} className={entry.corrupt ? 'log-line corrupt' : 'log-line'}>
          {entry.text}
        </div>
      ))}
    </div>
  );
}
