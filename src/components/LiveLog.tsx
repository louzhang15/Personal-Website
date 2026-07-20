import { useEffect, useRef, useState } from 'react';
import type { LogEntry } from '../types';

type LiveLogProps = {
  entries: readonly LogEntry[];
};

export function LiveLog({ entries }: LiveLogProps) {
  const [expanded, setExpanded] = useState(() => {
    try {
      return localStorage.getItem('livelog-expanded') !== 'false';
    } catch {
      return true;
    }
  });
  const feedRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    setExpanded((prev) => {
      const next = !prev;
      try { localStorage.setItem('livelog-expanded', String(next)); } catch { /* noop */ }
      return next;
    });
  };

  useEffect(() => {
    if (expanded && feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [entries, expanded]);

  const latest = entries[entries.length - 1];

  return (
    <aside className={`live-log${expanded ? ' is-expanded' : ''}`} aria-label="Live engineering log">
      <button
        type="button"
        className="live-log-toggle"
        onClick={toggle}
        aria-expanded={expanded}
        aria-label={expanded ? 'Collapse log' : 'Expand log'}
      >
        <span className="status-dot" aria-hidden="true" />
        <span className="live-log-pill-label">
          {expanded ? 'SYS_LOG' : (latest?.message.slice(0, 32) ?? 'SYS_LOG')}
        </span>
        <span className="live-log-count" aria-label={`${entries.length} entries`}>
          [{entries.length}]
        </span>
      </button>

      {expanded && (
        <div className="log-feed" ref={feedRef} aria-live="polite" aria-relevant="additions">
          {entries.slice(-8).map((entry) => (
            <div className={`log-line ${entry.severity}`} key={entry.id}>
              <span>{String(entry.id).padStart(3, '0')}</span>
              <p>{entry.message}</p>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
