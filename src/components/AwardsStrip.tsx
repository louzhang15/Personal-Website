import { IconAward } from './icons';

const awards = [
  { title: 'Best Use of ElevenLabs', event: 'ConUHacks X', year: '2026' },
  { title: 'Unexpected Expedition Award', event: 'RoboHacks', year: '2025' },
  { title: '5th Place Overall', event: 'RoboHacks', year: '2025' },
  { title: 'Finalist', event: 'UpStart 2026', year: '2026' },
  { title: 'Participant', event: 'McHacks 13', year: '2026' },
  { title: 'Participant', event: 'AOTC · Accenture', year: '2026' },
] as const;

export function AwardsStrip() {
  return (
    <section className="awards-section" aria-label="Awards and recognition">
      <p className="eyebrow">AWARDS // RECOGNITION</p>
      <div className="awards-track">
        {awards.map((award) => (
          <div className="award-chip" key={`${award.event}-${award.title}`}>
            <IconAward size={12} />
            <span className="award-title">{award.title}</span>
            <span className="award-event">{award.event} &rsquo;{award.year.slice(2)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
