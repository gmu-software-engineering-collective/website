import { DISCORD_INVITE_URL, TOOLS } from "./content";

// The marquee shows the list twice; the copy is hidden from screen readers
function ToolList({ hidden = false }) {
  return (
    <ul className="tool-strip__list" aria-hidden={hidden || undefined}>
      {TOOLS.map((tool) => (
        <li className="tool-strip__item" key={tool.name}>
          <img src={tool.icon} alt="" width="20" height="20" />
          {tool.name}
        </li>
      ))}
    </ul>
  );
}

function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <p className="eyebrow">Software Engineering Collective at GMU</p>
        <h1>Build Software Like a Real Engineering Team</h1>
        <p className="hero__lead">
          A student engineering organization where members plan, design, build,
          review, and ship real software together. No experience needed.
        </p>
        <div className="button-row button-row--center">
          <a className="btn-brutal" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
            Join on Discord
          </a>
          <a className="btn-brutal btn-brutal--secondary" href="#how-we-work">
            See How We Work
          </a>
        </div>

        <div className="tool-strip">
          <p className="tool-strip__label">Tools we build with</p>
          <div className="tool-strip__viewport">
            <div className="tool-strip__track">
              <ToolList />
              <ToolList hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
