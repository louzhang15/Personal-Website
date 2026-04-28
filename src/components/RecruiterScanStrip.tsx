import { techStackMatrix } from '../../portfolio-export';
import type { LogDispatcher } from '../types';

type RecruiterScanStripProps = {
  onLog: LogDispatcher;
};

export function RecruiterScanStrip({ onLog }: RecruiterScanStripProps) {
  const scanItems = [
    ['SCHOOL', 'Polytechnique Montreal'],
    ['INCOMING', 'Tesla // Jun 2026'],
    ['AEROSPACE', 'Lockheed Martin'],
    ['CAD CORE', techStackMatrix.Design.join(' / ')],
  ];

  return (
    <div className="scan-strip" aria-label="Recruiter scan highlights">
      {scanItems.map(([label, value]) => (
        <button
          className="scan-chip"
          key={label}
          type="button"
          onClick={() => onLog(`SCAN_LOCK: ${label} // ${value}`, 'access')}
        >
          <span>{label}</span>
          <strong>{value}</strong>
        </button>
      ))}
    </div>
  );
}
