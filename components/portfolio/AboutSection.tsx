import { siteConfig } from '@/data/site';

export default function AboutSection() {
  const { about } = siteConfig;

  return (
    <section id="about" className="section" data-place="About">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Approach</p>
          <h2 className="section-title">About</h2>
        </header>
        <ul className="pillar-grid">
          {about.pillars.map((pillar, i) => (
            <li key={pillar.title} className="card pillar" data-reveal>
              {/* On a phone the title is a switch and the text opens under it.
                  On wider screens CSS hides the switch and shows the text. */}
              <h3 className="pillar-title">
                <label className="pillar-row">
                  <span className="pillar-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{pillar.title}</span>
                  <input type="checkbox" className="pillar-switch" aria-label={`Show text: ${pillar.title}`} />
                </label>
              </h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </li>
          ))}
        </ul>
        <details className="disclosure about-more">
          <summary>Read more</summary>
          <div className="disclosure-body prose">
            <p>{about.intro}</p>
            <p>{about.standard}</p>
          </div>
        </details>
      </div>
    </section>
  );
}
