import { useEffect, useRef, useState } from 'react';
import { technicalBriefs } from '../../portfolio-export';
import type { LogDispatcher } from '../types';

type TechnicalBriefGridProps = {
  onLog: LogDispatcher;
  flicker: () => void;
};

function SensorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    const draw = (time: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const scale = window.devicePixelRatio || 1;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < 52; i += 1) {
        const x = ((i * 43 + time * 0.028) % width) * (0.65 + pointerX * 0.55);
        const y = (height / 2) + Math.sin(time * 0.002 + i) * (18 + pointerY * 26);
        ctx.fillStyle = i % 4 === 0 ? 'rgba(249,115,22,.8)' : 'rgba(59,130,246,.72)';
        ctx.fillRect(x % width, y, 3, 3);
      }
      raf = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width;
      pointerY = (event.clientY - rect.top) / rect.height;
    };

    canvas.addEventListener('pointermove', move);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas className="sensor-canvas" ref={canvasRef} aria-hidden="true" />;
}

function ExplodedSvg({ active }: { active: boolean }) {
  return (
    <svg className="exploded-svg" viewBox="0 0 220 110" role="img" aria-label="Simulated exploded assembly">
      <line x1="20" y1="55" x2="200" y2="55" />
      <rect x={active ? 18 : 48} y="34" width="44" height="42" />
      <rect x="88" y="26" width="44" height="58" />
      <rect x={active ? 158 : 128} y="34" width="44" height="42" />
      <circle cx="110" cy="55" r="14" />
    </svg>
  );
}

export function TechnicalBriefGrid({ onLog, flicker }: TechnicalBriefGridProps) {
  const [exploded, setExploded] = useState(false);

  return (
    <section className="section-block" id="briefs">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FEATURED DEEP DIVES</p>
          <h2>Mechanical systems dossier</h2>
        </div>
      </div>
      <div className="brief-grid">
        {technicalBriefs.map((brief) => (
          <article
            className="brief-card"
            key={brief.id}
            onMouseEnter={() => onLog(brief.liveLogMessage, 'access')}
          >
            <div className="panel-topline">
              <span>{brief.classification}</span>
              <span>{brief.id}</span>
            </div>
            <h3>{brief.title}</h3>
            <p>{brief.role ?? brief.achievement ?? 'Structural payload integration'}</p>
            <p>{brief.focus}</p>
            {brief.interactiveDetails.explodedView ? (
              <>
                <ExplodedSvg active={exploded} />
                <button
                  type="button"
                  onClick={() => {
                    setExploded((value) => !value);
                    flicker();
                    onLog('CSA_EXPLODED_VIEW_TOGGLE // VECTOR_ASSEMBLY_SHIFT', 'alert');
                  }}
                >
                  Toggle Exploded View
                </button>
              </>
            ) : null}
            {brief.interactiveDetails.particleFlow ? <SensorCanvas /> : null}
            {brief.interactiveDetails.structuralPayload ? <div className="rocket-schematic" /> : null}
            <div className="formula-row">
              {brief.formulas.map((formula) => (
                <code key={formula}>{formula}</code>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
