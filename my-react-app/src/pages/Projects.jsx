import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import withLogger from '../hoc/withLogger';

// EDIT THIS: your school and personal projects
const PROJECTS = [
  { id: 1, title: 'Study Planner', tag: 'Personal', summary: 'Plan deadlines and exams with reminders.' },
  { id: 2, title: 'Capstone: Library System', tag: 'School', summary: 'Book borrowing system for our department.' },
  { id: 3, title: 'Class Notes Site', tag: 'School', summary: 'Shared notes for my section, built with React.' },
  { id: 4, title: 'Budget Tracker', tag: 'Personal', summary: 'Track weekly allowance and spending.' }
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
          <p>A {selected.tag.toLowerCase()} project. Add your tools, role, and GitHub / live links here.</p>
        </Modal>
      )}
    </section>
  );
}
export default withLogger(Projects, 'Projects');
