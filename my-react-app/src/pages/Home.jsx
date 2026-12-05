import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal';
import ContactForm from '../components/ContactForm';
import withLogger from '../hoc/withLogger';

// EDIT THIS: your personal details
const PROFILE = {
  name: 'Your Name',
  headline: "I'm a student learning to build things for the web.",
  school: 'Your University',
  course: 'BS Information Technology, 3rd year',
  about: 'I enjoy turning class projects into real apps. Outside school I play guitar and run a small study group.',
  skills: ['React', 'JavaScript', 'HTML & CSS', 'Sass', 'Git & GitHub', 'Figma'],
  education: [
    { year: '2023 – now', title: 'BS Information Technology', place: 'Your University' },
    { year: '2019 – 2023', title: 'Senior High School, STEM', place: 'Your High School' }
  ],
  email: 'you@example.com',
  github: 'https://github.com/your-username',
  achievements: ["Dean's Lister, 2 semesters", 'Hackathon finalist, 2025']
};

function Home() {
  const [open, setOpen] = useState(false);
  return (
    <section className="container page">
      <p className="eyebrow">Hi, I'm {PROFILE.name}</p>
      <h1>{PROFILE.headline}</h1>
      <p className="lead">{PROFILE.course} at {PROFILE.school}. {PROFILE.about}</p>
      <div className="actions">
        <Link to="/projects" className="btn">View projects</Link>
        <button className="btn ghost" onClick={() => setOpen(true)}>Contact me</button>
        <a className="btn ghost" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>

      <div className="grid" style={{ marginTop: '3rem' }}>
        <div className="card">
          <h2>Skills</h2>
          <div className="filters" style={{ margin: 0 }}>
            {PROFILE.skills.map((s) => <span key={s} className="badge">{s}</span>)}
          </div>
        </div>
        <div className="card">
          <h2>Education</h2>
          {PROFILE.education.map((e) => (
            <p key={e.title}><strong>{e.title}</strong><br />{e.place}, {e.year}</p>
          ))}
        </div>
        <div className="card">
          <h2>Achievements</h2>
          {PROFILE.achievements.map((a) => <p key={a}>{a}</p>)}
        </div>
      </div>

      {open && (
        <Modal title="Contact me" onClose={() => setOpen(false)}>
          <ContactForm />
        </Modal>
      )}
    </section>
  );
}
export default withLogger(Home, 'Home');
