import { PODS } from "./content";

// Neobrutalist window cards like About's, each in its pod's pastel color
function PodsSection() {
  return (
    <section className="section" id="pods">
      <div className="container">
        <h2 className="section__title">Pods</h2>
        <p className="section__lead">Pick the part of the system you want to learn.</p>
        <div className="pod-grid">
          {PODS.map((pod) => (
            <article className="pod-card" key={pod.name} style={{ "--pod-color": pod.color }}>
              <div className="pod-card__head" aria-hidden="true">{pod.name.toLowerCase()}/</div>
              <div className="pod-card__body">
                <h3>{pod.name}</h3>
                <p>{pod.text}</p>
                <ul>
                  {pod.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PodsSection;
