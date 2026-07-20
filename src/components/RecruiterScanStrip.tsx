import { experienceTimeline, techStackMatrix } from '../../portfolio-export';
import type { LogDispatcher } from '../types';

type RecruiterScanStripProps = {
  onLog: LogDispatcher;
};

const statusColors: Record<string, string> = {
  COMPLETED: '#22c55e',
  ACTIVE_PREPARATION: '#f97316',
  ACTIVE: '#f97316',
  EXPECTED: '#3b82f6',
};

const scanItems = [
  {
    label: "POLYMTL '27",
    value: 'Mech. Engineering',
    status: experienceTimeline.find((e) => e.id === 'EXP-POLYMTL')?.status ?? 'EXPECTED',
    logKey: 'ACADEMIC_CORE: POLYMTL_MECH_ENG // EN_FR_CN',
  },
  {
    label: 'TESLA',
    value: 'Currently interning at Tesla',
    status: experienceTimeline.find((e) => e.id === 'EXP-TESLA-2026')?.status ?? 'ACTIVE',
    logKey: 'ACTIVE: TESLA_LFP_FACTORY // LFP_CELL_MFG_MEGAPACKS',
  },
  {
    label: 'LOCKHEED',
    value: 'Engineering Intern',
    status: experienceTimeline.find((e) => e.id === 'EXP-LOCKHEED')?.status ?? 'COMPLETED',
    logKey: 'COMPLETED: LOCKHEED_MARTIN // CATIA_GDT_FEA',
  },
  {
    label: 'CAD CORE',
    value: techStackMatrix.Design.join(' / '),
    status: 'ACTIVE' as const,
    logKey: `TOOLS: ${techStackMatrix.Design.join(' + ')}`,
  },
];

export function RecruiterScanStrip({ onLog }: RecruiterScanStripProps) {
  return (
    <div className="scan-strip" aria-label="Recruiter scan highlights" role="navigation">
      {scanItems.map((item) => (
        <button
          className="scan-chip"
          key={item.label}
          type="button"
          onClick={() => onLog(`SCAN_LOCK: ${item.logKey}`, 'access')}
        >
          <span className="scan-chip-label">
            <span
              className="status-dot-mini"
              style={{ background: statusColors[item.status] }}
              aria-label={item.status.replace(/_/g, ' ').toLowerCase()}
            />
            {item.label}
          </span>
          <strong>{item.value}</strong>
        </button>
      ))}
    </div>
  );
}
