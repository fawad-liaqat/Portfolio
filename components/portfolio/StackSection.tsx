import { stackDefinition, stackLabels } from "@/data/stack";
import DpiStackDiagram from "./DpiStackDiagram";

// The system behind the payment: identity, payments and data sharing, with the
// work on each layer. Content: data/stack.ts.
export default function StackSection() {
  return (
    <section className="section stack-section" aria-labelledby="stack-title" data-place="The system behind it">
      <div className="container">
        <header className="section-head" data-reveal>
          <h2 id="stack-title" className="section-title">
            {stackLabels.sectionTitle}
          </h2>
          <p className="section-intro">{stackDefinition}</p>
        </header>
        <DpiStackDiagram />
      </div>
    </section>
  );
}
