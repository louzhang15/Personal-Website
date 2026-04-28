import { techStackMatrix } from '../../portfolio-export';

export function TechStackRadar() {
  const groups = Object.entries(techStackMatrix);

  return (
    <section className="radar-panel" aria-label="Technical stack radar">
      <div className="panel-topline">
        <span>TECH STACK MATRIX</span>
        <span>RADAR</span>
      </div>
      <div className="radar-visual">
        <div className="radar-ring ring-1" />
        <div className="radar-ring ring-2" />
        <div className="radar-sweep" />
        {groups.map(([group], index) => (
          <span className={`radar-node node-${index}`} key={group}>
            {group}
          </span>
        ))}
      </div>
      <div className="stack-grid">
        {groups.map(([group, tools]) => (
          <div key={group}>
            <h3>{group}</h3>
            <p>{tools.join(' // ')}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
