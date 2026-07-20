const kpis = [
  { value: '12%', label: 'System mass reduction', detail: 'CSA Lunar LEAP' },
  { value: '2.5×', label: 'Structural safety factor', detail: 'CSA LEAP — lunar night FEA' },
  { value: '50+', label: 'Part interfaces managed', detail: 'AL-6061 integration' },
  { value: '3×', label: 'Sensor redundancy', detail: 'Nursie fall-detection' },
  { value: '4', label: 'Hackathon awards', detail: 'ConUHacks · RoboHacks · UpStart · McHacks' },
] as const;

export function KpiBand() {
  return (
    <section className="kpi-band" aria-label="Key achievements">
      <p className="eyebrow">PROOF OF WORK</p>
      <div className="kpi-grid">
        {kpis.map((kpi) => (
          <div className="kpi-tile" key={kpi.label}>
            <span className="kpi-value">{kpi.value}</span>
            <span className="kpi-label">{kpi.label}</span>
            <span className="kpi-detail">{kpi.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
