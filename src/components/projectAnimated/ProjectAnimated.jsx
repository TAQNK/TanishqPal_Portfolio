
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./ProjectAnimated.css";



const projectColors = [
  "#F44389",
  "#F0C94C",
  "#8EC8B0",
  "#A5B8F0"
];

const ProjectAnimated = ({ projects = [] }) => {
  const [activeProject, setActiveProject] = useState(0);

  const scrollRef = useRef(null);
  const projectRefs = useRef([]);
  const loopCloneRef = useRef(null);
    console.log(projects)
  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          // Reached duplicate of first project
          if (entry.target.dataset.loopClone === "true") {
            setActiveProject(0);

            requestAnimationFrame(() => {
              container.scrollTop = 0;
            });

            return;
          }

          setActiveProject(Number(entry.target.dataset.index));
        });
      },
      {
        root: container,
        threshold: 0.99
      }
    );

    projectRefs.current.forEach((project) => {
      if (project) observer.observe(project);
    });

    if (loopCloneRef.current) {
      observer.observe(loopCloneRef.current);
    }

    return () => observer.disconnect();
  }, [projects]);

  const goToProject = (index) => {
    const container = scrollRef.current;
    const project = projectRefs.current[index];

    if (!container || !project) return;

    const position =
      project.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop;

    container.scrollTo({
      top: position,
      behavior: "smooth"
    });
  };

  // Reusable project card
  const renderProject = (project, index, isClone = false) => {
    const color =
      project.color ||
      projectColors[index % projectColors.length];

    return (
      <article
        key={isClone ? "loop-clone" : `${project.title}-${index}`}
        className={`project-card ${isClone ? "project-card-loop-clone" : ""}`}
        data-index={index}
        data-loop-clone={isClone ? "true" : undefined}
        ref={(element) => {
          if (isClone) {
            loopCloneRef.current = element;
          } else {
            projectRefs.current[index] = element;
          }
        }}
        style={{ "--project-color": color }}
      >

        <div className="project-info">

          <p className="project-date">
            <span>●</span> {project.dated}
          </p>

          <h2>{project.title}</h2>

          <p className="project-description">
            {project.description}
          </p>

          {project.gitLink && (
            <a
              href={project.gitLink}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              VIEW PROJECT
              <ArrowUpRight size={18} />
            </a>
          )}

          <div className="project-tags">
            {project.tags?.map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </div>

        </div>

        <div className="project-image-wrapper">
          <div className="project-image-frame">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
            />
          </div>
        </div>

      </article>
    );
  };

  if (!projects.length) return null;

  return (
    <section className="projects-showcase">

      <div className="project-tabs">
        {projects.map((project, index) => (
          <button
            type="button"
            key={index}
            className={`project-tab ${
              activeProject === index ? "active" : ""
            }`}
            style={{
              "--tab-color":
                project.color ||
                projectColors[index % projectColors.length]
            }}
            onClick={() => goToProject(index)}
          >
            ✦ PROJECT {String(index + 1).padStart(2, "0")}
          </button>
        ))}
      </div>

      <div className="projects-scroll" ref={scrollRef}>

        {projects.map((project, index) =>
          renderProject(project, index)
        )}

      
      </div>

    </section>
  );
};

export default ProjectAnimated;

