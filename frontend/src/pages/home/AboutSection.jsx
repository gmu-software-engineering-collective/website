import { ABOUT, DIFFERENCES } from "./content";

function AboutCard({ title, children }) {
  return (
    <article className="about-card">
      <h3 className="about-card__title">{title}</h3>
      {children}
    </article>
  );
}

// Short version here; the full About page comes later behind "Learn more"
function AboutSection() {
  return (
    <section className="section section--after-hero" id="about">
      <div className="container">
        <h2 className="section__title">About SEC</h2>
        <p className="about__intro">{ABOUT.intro}</p>

        <div className="about">
          <AboutCard title="Mission">
            <p>{ABOUT.mission}</p>
          </AboutCard>
          <AboutCard title="Vision">
            <p>{ABOUT.vision}</p>
          </AboutCard>
          <AboutCard title="What makes us different">
            <ul className="about-card__list">
              {DIFFERENCES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </AboutCard>
        </div>

        <p className="about__more">
          <a className="text-link" href="#">Learn more about SEC →</a>
        </p>
      </div>
    </section>
  );
}

export default AboutSection;
