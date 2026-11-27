import { GITHUB_URL, PROJECTS } from "./content";

const STATUS_LABELS = {
  "in-progress": "In progress",
  shipped: "Shipped",
  planning: "Planning",
};

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__shot">
        {project.screenshot ? (
          <img src={project.screenshot} alt={`Screenshot of ${project.name}`} />
        ) : (
          <span>[ screenshot ]</span>
        )}
      </div>
      <div className="project-card__body">
        <div className="project-card__head">
          <h3>{project.name}</h3>
          <span className={`project-card__status project-card__status--${project.status}`}>
            {STATUS_LABELS[project.status]}
          </span>
        </div>
        <p>{project.summary}</p>
        <ul className="project-card__stack" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <a className="btn-brutal project-card__link" href={project.repo} target="_blank" rel="noopener noreferrer">
          View on GitHub
        </a>
      </div>
    </article>
  );
}

function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        <p className="section__lead">Real projects, built and shipped by members.</p>

        {/* One row that scrolls sideways as more projects are added */}
        <div className="project-row" role="region" aria-label="Projects" tabIndex={0}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <p className="projects__more">
          <a className="btn-brutal btn-brutal--secondary" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            All our code is public on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}

export default ProjectsSection;
