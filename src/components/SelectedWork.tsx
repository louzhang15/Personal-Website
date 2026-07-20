import { useEffect, useRef, useState } from 'react';
import { projects } from '../../portfolio-export';
import type { LogDispatcher } from '../types';
import { IconExternal, IconGithub } from './icons';

type SelectedWorkProps = {
  onLog: LogDispatcher;
};

const categories = ['All', 'Aerospace & Mechanical', 'Robotics & IoT', 'Software & AI'] as const;
type Category = (typeof categories)[number];

export function SelectedWork({ onLog }: SelectedWorkProps) {
  const [active, setActive] = useState<Category>('All');
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>('.work-card');
    if (!items) return;
    items.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(12px)';
      const timer = window.setTimeout(() => {
        el.style.transition = 'opacity 240ms ease, transform 240ms ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 48);
      return () => clearTimeout(timer);
    });
  }, [active]);

  return (
    <section className="selected-work" id="work" aria-label="Selected projects">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects &amp; builds</h2>
        </div>
        <div className="work-filters" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip${active === cat ? ' is-active' : ''}`}
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="work-grid" ref={listRef}>
        {filtered.map((project) => (
          <article
            className="work-card"
            key={project.id}
            onMouseEnter={() => onLog(`DECRYPTING // ${project.title.toUpperCase().replace(/ /g, '_')}`, 'access')}
          >
            <div className="panel-topline">
              <span>{project.category.toUpperCase()}</span>
              <span>{project.id}</span>
            </div>

            {project.media.image && (
              <div className="work-card-image" style={{ backgroundImage: `url(${project.media.image})` }} role="img" aria-label={project.title} />
            )}

            <h3>{project.title}</h3>
            <p className="work-subtitle">{project.subtitle}</p>
            <p className="work-summary">{project.summary.slice(0, 180)}{project.summary.length > 180 ? '…' : ''}</p>

            <div className="skill-chips">
              {project.skills.slice(0, 5).map((skill) => (
                <span className="skill-chip" key={skill}>{skill}</span>
              ))}
            </div>

            <div className="work-links">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-link"
                  aria-label={`${project.title} GitHub repository`}
                  onClick={() => onLog(`GITHUB_ACCESS // ${project.id}`, 'access')}
                >
                  <IconGithub size={14} />
                  GitHub
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-link"
                  aria-label={`${project.title} demo`}
                  onClick={() => onLog(`DEMO_ACCESS // ${project.id}`, 'access')}
                >
                  <IconExternal size={14} />
                  Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
