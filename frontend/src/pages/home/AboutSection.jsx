import differentIcon from "../../assets/about/different.png";
import missionIcon from "../../assets/about/mission.png";
import visionIcon from "../../assets/about/vision.png";
import { ABOUT, DIFFERENCES } from "./content";

// Each card looks like a small terminal window with a file name in its top bar
function AboutCard({ file, icon, title, children }) {
  return (
    <article className="about-card">
      <div className="about-card__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>~/sec/{file}</span>
      </div>
      <div className="about-card__body">
        <h3 className="about-card__title">
          <img className="about-card__icon" src={icon} alt="" width="40" height="40" />
          {title}
        </h3>
        {children}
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
          <AboutCard file="mission.md" icon={missionIcon} title="Mission">
            <p>{ABOUT.mission}</p>
          </AboutCard>
          <AboutCard file="vision.md" icon={visionIcon} title="Vision">
            <p>{ABOUT.vision}</p>
          </AboutCard>
          <AboutCard file="different.md" icon={differentIcon} title="What makes us different">
            <ul className="about-card__list">
              {DIFFERENCES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </AboutCard>
        </div>

        <p className="about__more">
          <a className="button button--secondary" href="#">Learn more about SEC</a>
        </p>
      </div>
    </section>
  );
}

export default AboutSection;
