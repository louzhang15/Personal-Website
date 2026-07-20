import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  experienceTimeline,
  liveLog,
  masterPrompt,
  techStackMatrix,
  uiRefinements,
} from '../portfolio-export';
import { DecryptText } from './components/DecryptText';
import { ExperienceGantt } from './components/ExperienceGantt';
import { HeroAssembly } from './components/HeroAssembly';
import { LiveLog } from './components/LiveLog';
import { RecruiterScanStrip } from './components/RecruiterScanStrip';
import { TechnicalBriefGrid } from './components/TechnicalBriefGrid';
import { TechStackRadar } from './components/TechStackRadar';
import type { LogEntry, LogSeverity } from './types';

const languages = ['EN // Mechanical Systems', 'FR // Conception mecanique', 'CN // Mechanical Engineering'] as const;

export default function App() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [flicker, setFlicker] = useState(false);
  const [languageIndex, setLanguageIndex] = useState(0);
  const [decryptTrigger, setDecryptTrigger] = useState(0);

  const addLog = useCallback((message: string, severity: LogSeverity = 'system') => {
    setLogs((current) => [
      ...current.slice(-9),
      {
        id: current.length + 1,
        message,
        severity,
      },
    ]);
  }, []);

  const triggerFlicker = useCallback(() => {
    setFlicker(true);
    window.setTimeout(() => setFlicker(false), uiRefinements.flickerMs);
    addLog(liveLog.defaultEvents.onClick.message, liveLog.defaultEvents.onClick.severity);
  }, [addLog]);

  useEffect(() => {
    addLog(liveLog.defaultEvents.pageLoad.message, liveLog.defaultEvents.pageLoad.severity);
  }, [addLog]);

  useEffect(() => {
    let locked = false;
    const onScroll = () => {
      if (locked) return;
      locked = true;
      addLog(liveLog.defaultEvents.onScroll.message, liveLog.defaultEvents.onScroll.severity);
      window.setTimeout(() => {
        locked = false;
      }, 900);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [addLog]);

  const scanSummary = useMemo(() => {
    return [
      `Polytechnique Montreal // expected ${experienceTimeline[2].expected}`,
      'Currently interning at Tesla // LFP Cell Mfg // Megapacks',
      'Lockheed Martin // structural standards',
      techStackMatrix.Design.join(' // '),
    ];
  }, []);

  return (
    <main className={flicker ? 'app-shell is-flickering' : 'app-shell'}>
      <div className="technical-grid" />
      <RecruiterScanStrip onLog={addLog} />
      <HeroAssembly onLog={addLog} flicker={triggerFlicker} />
      <section className="scan-priority" aria-label="Six second recruiter scan">
        <div>
          <p className="eyebrow">SIX SECOND SCAN</p>
          <h2>{masterPrompt.visualFramework.aesthetic}</h2>
        </div>
        <div className="priority-grid">
          {scanSummary.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <button
          className="language-toggle"
          type="button"
          onClick={() => {
            setLanguageIndex((index) => (index + 1) % languages.length);
            setDecryptTrigger((value) => value + 1);
            triggerFlicker();
            addLog('LANGUAGE_DECRYPT_SEQUENCE // EN_FR_CN', 'scan');
          }}
        >
          <DecryptText value={languages[languageIndex]} trigger={decryptTrigger} />
        </button>
      </section>
      <div className="content-grid">
        <ExperienceGantt onLog={addLog} />
        <TechStackRadar />
      </div>
      <TechnicalBriefGrid onLog={addLog} flicker={triggerFlicker} />
      <footer>
        <span>LOUIS ZHANG // MECHANICAL ENGINEERING PORTFOLIO</span>
        <span>CAD // FEA // MANUFACTURING // ROBOTICS</span>
      </footer>
      <LiveLog entries={logs} />
    </main>
  );
}
