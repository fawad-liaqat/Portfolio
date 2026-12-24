import { guide } from "@/data/guide";

// "Where to start": three rows, each with who it is for, a question and a
// button. The whole row is the link. On phones the button is an arrow, and the
// first row's words sit beside its label. Content: data/guide.ts.
export default function StartGuide() {
  return (
    <section id="start" className="start" data-place={guide.title} aria-labelledby="start-title">
      <div className="container">
        <h2 id="start-title" className="start-title">
          {guide.title}
        </h2>
        <p className="start-intro">{guide.intro}</p>
        <ul className="start-rows">
          {guide.items.map((item, i) => (
            <li key={item.id} className="start-item">
              <p className="start-label">
                {item.label}
                {/* Phones only. The link's name already has these words. */}
                {i === 0 && (
                  <span className="start-cue" aria-hidden="true">
                    {item.action}
                  </span>
                )}
              </p>
              <div className="start-body">
                <h3 className="start-q">
                  <a
                    className="start-link"
                    id={`start-q-${item.id}`}
                    href={item.href}
                    aria-labelledby={`start-q-${item.id} start-a-${item.id}`}
                  >
                    {item.question}
                  </a>
                </h3>
                <p className="start-text">{item.text}</p>
              </div>
              <span className={`btn start-go ${i === 0 ? "btn-primary" : "btn-secondary"}`}>
                <span id={`start-a-${item.id}`} className="start-go-text">
                  {item.action}
                </span>
                <span className="start-go-arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
