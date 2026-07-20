import { IconGithub, IconLinkedin, IconMail, IconMapPin } from './icons';

export function ContactPanel() {
  return (
    <section className="contact-panel" id="contact" aria-label="Contact information">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CONTACT // AVAILABILITY</p>
          <h2>Let&apos;s connect</h2>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-block">
          <p className="contact-availability">
            Currently at Tesla — LFP Cell Manufacturing for Megapacks (Jun 2026 – Present). Open to Winter/Summer 2027 opportunities.
          </p>
          <div className="contact-meta">
            <span className="contact-location">
              <IconMapPin size={14} />
              Montreal, QC — Polytechnique Montréal &rsquo;27
            </span>
          </div>
        </div>

        <div className="contact-links">
          <a
            href="mailto:zlouis2005@gmail.com"
            className="contact-cta"
            aria-label="Email Louis Zhang"
          >
            <IconMail size={16} />
            zlouis2005@gmail.com
          </a>
          <a
            href="https://github.com/Louiszhang2005-1"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-cta"
            aria-label="Louis Zhang on GitHub"
          >
            <IconGithub size={16} />
            github.com/Louiszhang2005-1
          </a>
          <a
            href="https://linkedin.com/in/louiszhang2005"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-cta"
            aria-label="Louis Zhang on LinkedIn"
          >
            <IconLinkedin size={16} />
            linkedin.com/in/louiszhang2005
          </a>
        </div>
      </div>
    </section>
  );
}
