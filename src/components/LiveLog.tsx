import type { LogEntry } from '../types';

type LiveLogProps = {
  entries: readonly LogEntry[];
};

export function LiveLog({ entries }: LiveLogProps) {
  return (
    <aside className="live-log" aria-label="Live engineering log">
      <div className="panel-topline">
        <span>LIVE LOG</span>
        <span className="status-dot" />
      </div>
      <div className="log-feed">
        {entries.slice(-7).map((entry) => (
          <div className={`log-line ${entry.severity}`} key={entry.id}>
            <span>{String(entry.id).padStart(3, '0')}</span>
            <p>{entry.message}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}
