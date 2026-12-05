import LegacyBadge from './LegacyBadge';

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="card">
      <LegacyBadge label={project.tag} />
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <button className="btn" onClick={() => onOpen(project)}>View Project's info</button>
    </article>
  );
}
