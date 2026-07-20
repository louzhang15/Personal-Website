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

const statusConfig: Record<string, { label: string; color: string }> = {
  ACTIVE_PREPARATION: { label: 'UPCOMING', color: '#f97316' },
  ACTIVE: { label: 'ACTIVE', color: '#f97316' },
  COMPLETED: { label: 'COMPLETED', color: '#22c55e' },
  EXPECTED: { label: 'IN PROGRESS', color: '#3b82f6' },
};

export function ExperienceGantt({ onLog }: ExperienceGanttProps) {
  return (
    <section className="section-block" id="experience">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PROFESSIONAL HISTORY</p>
          <h2>Experience timeline</h2>
        </div>
      </div>
      <div className="gantt">
        {experienceTimeline.map((entry) => {
          const sc = statusConfig[entry.status] ?? { label: entry.status, color: '#8ca1b6' };
          return (
            <article
              className="gantt-row"
              key={entry.id}
              onMouseEnter={() => onLog(entry.hoverLiveLogMeta.message, entry.hoverLiveLogMeta.severity)}
            >
              <div>
                <span className="status-pill" style={{ '--pill-color': sc.color } as React.CSSProperties}>
                  {sc.label}
                </span>
                <h3>{entry.company}</h3>
                <p>{entry.role}</p>
                <p className="gantt-dates">
                  {entry.startDate}
                  {entry.endDate ? ` — ${entry.endDate}` : entry.expected ? ` — exp. ${entry.expected}` : ''}
                </p>
              </div>
              <div className="gantt-track">
                <div className="gantt-bar" style={{ width: widths[entry.id] }}>
                  <span>{entry.location}</span>
                </div>
              </div>
              <p className="gantt-focus">{entry.focus}</p>
              <div className="skill-chips gantt-skills">
                {entry.skills.slice(0, 4).map((skill) => (
                  <span className="skill-chip" key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
