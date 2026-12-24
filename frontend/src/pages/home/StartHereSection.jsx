import { START_HERE } from "./content";

function StartHereSection() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section__title">Your First Week</h2>
        <p className="section__lead">Everything a new member needs in week one.</p>
        <div className="start-term">
          <div className="start-term__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>~/sec — start-here.sh</span>
          </div>
          <div className="start-term__body">
            <p className="start-term__prompt">$ ./start-here.sh</p>
            <ol className="start-term__steps">
              {START_HERE.map((step, index) => (
                <li className="start-term__step" key={step.title}>
                  <span className="start-term__num">[{index + 1}/{START_HERE.length}]</span>
                  <strong>{step.title}</strong>
                  <span className="start-term__dots" aria-hidden="true" />
                  <a className="text-link" href={step.href}>{step.link} →</a>
                  <span className="start-term__note"># {step.text}</span>
                </li>
              ))}
            </ol>
            <p className="start-term__prompt" aria-hidden="true">
              $<span className="start-term__cursor" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StartHereSection;
