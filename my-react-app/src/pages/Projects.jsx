import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import withLogger from '../hoc/withLogger';

// EDIT THIS: your school and personal projects
const PROJECTS = [
  {
    id: 1,
    title: "bake'd",
    tag: 'Personal',
    summary: 'A responsive bakery website designed to showcase pastry products, business information, and customer inquiries. Developed using HTML, CSS, and Bootstrap 5 to create a user-friendly browsing experience.',
    tools: ['HTML', 'CSS', 'Bootstrap 5'],
    link: ''
  },
  {
    id: 2,
    title: 'GigSkarte',
    tag: 'School',
    summary: 'A mobile application that connects users with other users who need help with everyday tasks and errands. I was one of the developers of this mobile app that was created for the SOCIT - SHS Bootcamp S.Y 2024-2025.',
    tools: [],
    link: ''
  },
  {
    id: 3,
    title: 'LINGAP: DSWD Donation Application',
    tag: 'School',
    summary: 'A Python-based donation management application designed to help organize donation records and support the management of donation-related information. Developed with the goal of promoting efficient donation tracking and supporting community assistance initiatives. I was one of the developers of this Python app for our subject Data Structures.',
    tools: ['Python'],
    link: ''
  },
  {
    id: 4,
    title: 'TechZone Database',
    tag: 'School',
    summary: 'A database design project focused on organizing product information, customer records, suppliers, and sales transactions. Utilizes MySQL Workbench and Entity Relationship Diagrams (ERD) to establish structured database relationships.',
    tools: ['MySQL Workbench', 'ERD'],
    link: ''
  }
];

function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const tags = ['All', ...new Set(PROJECTS.map((p) => p.tag))];
  const visible = useMemo(() => PROJECTS.filter((p) => filter === 'All' || p.tag === filter), [filter]);

  return (
    <section className="container page">
      <h1>Projects</h1>
      <div className="filters">
        {tags.map((t) => (
          <button key={t} className={`btn ${t === filter ? '' : 'ghost'}`} onClick={() => setFilter(t)}>{t}</button>
        ))}
      </div>
      <div className="grid">
        {visible.map((p) => <ProjectCard key={p.id} project={p} onOpen={setSelected} />)}
      </div>
      {selected && (
        <Modal title={selected.title} onClose={() => setSelected(null)}>
          <p>{selected.summary}</p>
          {selected.tools.length > 0 && (
            <div className="filters" style={{ margin: '0 0 1rem' }}>
              {selected.tools.map((t) => <span key={t} className="badge">{t}</span>)}
            </div>
          )}
          {selected.link && (
            <a className="btn" href={selected.link} target="_blank" rel="noreferrer">View project</a>
          )}
        </Modal>
      )}
    </section>
  );
}
export default withLogger(Projects, 'Projects');