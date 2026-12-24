import { background } from "@/data/credentials";

function Certificate({ href, name }: { href: string; name: string }) {
  return (
    <a className="bg-cert" href={href} target="_blank" rel="noopener noreferrer">
      Certificate <span aria-hidden="true">↗</span>
      <span className="visually-hidden">: {name} (opens in a new tab)</span>
    </a>
  );
}

/**
 * Background: two blocks of rows, read like a CV. Content: data/credentials.ts.
 * The section id stays "training" so old links keep working.
 */
export default function CredentialsSection() {
  return (
    <section id="training" className="section" data-place="Background">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Experience, education and courses</p>
          <h2 className="section-title">Background</h2>
        </header>
        {background.map((block) => (
          <div key={block.id} className="bg-block" data-reveal>
            <h3 className="bg-label">{block.label}</h3>
            <ul className="bg-rows">
              {block.rows.map((row) => (
                <li key={row.title} className="bg-row">
                  <p className="bg-when">{row.when}</p>
                  <div className="bg-body">
                    <div className="bg-head">
                      <div>
                        <h4 className="bg-title">{row.title}</h4>
                        <p className="bg-org">{row.org}</p>
                      </div>
                      {row.href && <Certificate href={row.href} name={row.title} />}
                    </div>
                    {row.text && <p className="bg-text">{row.text}</p>}
                    {row.parts && (
                      <ul className="bg-parts">
                        {row.parts.map((part) => (
                          <li key={part.title}>
                            <div>
                              <p className="bg-part-title">{part.title}</p>
                              <p className="bg-part-text">{part.text}</p>
                            </div>
                            <Certificate href={part.href} name={part.title} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
