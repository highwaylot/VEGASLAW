const LAWS = [
  { id: 'LAW_00', name: 'Existence', status: 'active' },
  { id: 'LAW_01', name: 'Movement', status: 'editing' },
  { id: 'LAW_02', name: 'Boundary Reversal', status: 'locked' },
  { id: 'LAW_03', name: 'Population', status: 'locked' },
];

export function CodexPane() {
  return (
    <div className="codex-pane">
      {LAWS.map((law) => (
        <div key={law.id} className={`codex-row ${law.status}`}>
          <span className="codex-id">{law.id}</span>
          <span className="codex-name">{law.name}</span>
          <span className="codex-status">{law.status}</span>
        </div>
      ))}
    </div>
  );
}
