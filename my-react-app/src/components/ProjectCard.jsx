
function ProjectCard({ title, description, technologies, category, link }) {
  return (
    <div className="project-card">
      <div className="project-category">{category}</div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="project-technologies">
        {technologies.map((tech, index) => (
          <span key={index}>{tech}</span>
        ))}
      </div>

      {link && (
        <a href={link} target="_blank" rel="noreferrer">
          View Project →
        </a>
      )}
    </div>
  );
}

export default ProjectCard;
