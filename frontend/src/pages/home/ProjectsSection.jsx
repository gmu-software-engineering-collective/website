import { useEffect, useState } from "react";
import { fetchProjects } from "../../api/projects";
import { GITHUB_URL } from "./content";
import ProjectCard from "./ProjectCard";

// Published projects come from the Projects API, managed in Django Admin
function ProjectsSection() {
  const [result, setResult] = useState({ state: "loading", projects: [] });

  useEffect(() => {
    const controller = new AbortController();
    fetchProjects({ signal: controller.signal })
      .then((projects) => setResult({ state: projects.length ? "ready" : "empty", projects }))
      .catch((error) => {
        if (error.name === "AbortError") return;
        console.error(error);
        setResult({ state: "error", projects: [] });
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        <p className="section__lead">Real projects, built and shipped by members.</p>

        {result.state === "loading" && (
          <p className="projects__message" role="status">Loading projects…</p>
        )}
        {result.state === "empty" && (
          <p className="projects__message">No projects yet. Check back soon.</p>
        )}
        {result.state === "error" && (
          <p className="projects__message" role="alert">
            Projects couldn&apos;t be loaded right now. Please try again later.
          </p>
        )}
        {result.state === "ready" && (
          <ul className="project-grid" aria-label="Projects">
            {result.projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        )}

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
