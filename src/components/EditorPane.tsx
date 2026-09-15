import Editor from '@monaco-editor/react';
import { useStore } from '../state/store';

export function EditorPane() {
  const code = useStore((s) => s.code);
  const setCode = useStore((s) => s.setCode);
  const running = useStore((s) => s.running);
  const setRunning = useStore((s) => s.setRunning);

  return (
    <div className="editor-pane">
      <Editor
        height="100%"
        defaultLanguage="javascript"
        theme="vs-dark"
        value={code}
        onChange={(v) => setCode(v ?? '')}
        options={{
          fontSize: 13,
          minimap: { enabled: false },
          fontFamily: 'IBM Plex Mono, monospace',
        }}
      />
      <button className="run-btn" onClick={() => setRunning(!running)}>
        {running ? 'HALT' : 'RUN'}
      </button>
    </div>
  );
}
