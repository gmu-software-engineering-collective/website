// One published project from the Projects API. Optional fields that are empty are left out.
const STATUS_LABELS = {
  planning: "Planning",
  in_progress: "In progress",
  completed: "Completed",
};

function ProjectCard({ project }) {
  const statusLabel = STATUS_LABELS[project.status];

  return (
    <article className="project-card">
      <div className="project-card__head">
        <h3>{project.title}</h3>
        {statusLabel && (
          <span className={`project-card__status project-card__status--${project.status}`}>
            {statusLabel}
          </span>
        )}
      </div>
      {project.summary && <p>{project.summary}</p>}
      {project.repository_url && (
        <a
          className="btn-brutal project-card__link"
          href={project.repository_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub (opens in a new tab)`}
        >
          View on GitHub
        </a>
      )}
    </article>
  );
}

export default ProjectCard;
