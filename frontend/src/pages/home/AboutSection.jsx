import { ABOUT, DIFFERENCES } from "./content";

// A neobrutalist window: black title bar, white body, hard shadow, and one button
function AboutCard({ title, action, children }) {
  return (
    <article className="about-card">
      <h3 className="about-card__head">{title}</h3>
      <div className="about-card__body">
        {children}
        <a className="about-card__button" href={action.href}>{action.label}</a>
      </div>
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
          <AboutCard title="Mission" action={{ label: "See how we work", href: "#how-we-work" }}>
            <p>{ABOUT.mission}</p>
          </AboutCard>
          <AboutCard title="Vision" action={{ label: "See our projects", href: "#projects" }}>
            <p>{ABOUT.vision}</p>
          </AboutCard>
          <AboutCard title="What makes us different" action={{ label: "Join SEC", href: "#join" }}>
            <ul className="about-card__list">
              {DIFFERENCES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </AboutCard>
        </div>

        <p className="about__more">
          <a className="about-card__button about-card__button--large" href="#">Learn more about SEC</a>
        </p>
      </div>
    </section>
  );
}

export default AboutSection;
