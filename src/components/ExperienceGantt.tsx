import { experienceTimeline } from '../../portfolio-export';
import type { LogDispatcher } from '../types';

type ExperienceGanttProps = {
  onLog: LogDispatcher;
};

const widths: Record<string, string> = {
  'EXP-TESLA-2026': '32%',
  'EXP-LOCKHEED': '46%',
  'EXP-POLYMTL': '82%',
};

export function ExperienceGantt({ onLog }: ExperienceGanttProps) {
  return (
    <section className="section-block" id="experience">
      <div className="section-heading">
        <p>PROFESSIONAL HISTORY</p>
        <h2>Experience timeline</h2>
      </div>
      <div className="gantt">
        {experienceTimeline.map((entry) => (
          <article
            className="gantt-row"
            key={entry.id}
            onMouseEnter={() =>
              onLog(entry.hoverLiveLogMeta.message, entry.hoverLiveLogMeta.severity)
            }
          >
            <div>
              <span>{entry.status}</span>
              <h3>{entry.company}</h3>
              <p>{entry.role}</p>
            </div>
            <div className="gantt-track">
              <div className="gantt-bar" style={{ width: widths[entry.id] }}>
                <span>{entry.location}</span>
              </div>
            </div>
            <p className="gantt-focus">{entry.focus}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
