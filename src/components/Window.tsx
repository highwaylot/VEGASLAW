import { useRef, useState, type ReactNode } from 'react';

type Props = {
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  children: ReactNode;
};

// Minimal draggable pane. Snapping is deliberately not implemented — the
// design doc treats window arrangement as free-form UX, not a scored system.
export function Window({ title, x, y, width, height, children }: Props) {
  const [pos, setPos] = useState({ x, y });
  const dragRef = useRef<{ ox: number; oy: number } | null>(null);

  const onMouseDown = (e: React.MouseEvent) => {
    dragRef.current = { ox: e.clientX - pos.x, oy: e.clientY - pos.y };
    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      setPos({ x: ev.clientX - dragRef.current.ox, y: ev.clientY - dragRef.current.oy });
    };
    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  return (
    <div
      className="window"
      style={{ left: pos.x, top: pos.y, width, height }}
    >
      <div className="window-bar" onMouseDown={onMouseDown}>
        <span className="dot" />
        {title}
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}
