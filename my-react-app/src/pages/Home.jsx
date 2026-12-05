import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal';
import ContactForm from '../components/ContactForm';
import withLogger from '../hoc/withLogger';

const PROFILE = {
  name: 'Brent Yram Buce',
  headline: "A BSIT Student at Asia Pacific College. This project is for our subject Mobile Programming! Hope you enjoy my work :)",
  school: 'Asia Pacific College',
  course: 'BS Information Technology, 2nd year',
  about: "an IT student who enjoys exploring new technology and developing new skills. Aside from academics, I also enjoy playing games on my console like NBA 2k26, GTA 5, Tekken 7, etc. Also I love playing guitar, and spending quality time with my family.",
  skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Sass (SCSS)', 'Python', 'MySQL', 'Git', 'GitHub', 'Vercel', 'Microsoft Power Automate', 'UI/UX'],
  education: [
    { year: '2025 – now', title: 'BS Information Technology', place: 'Asia Pacific College' },
    { year: '2023 – 2025', title: 'SHS, STEM', place: 'Asia Pacific College' }
  ],
  email: 'bpbuce@student.apc.edu.ph',
  github: 'https://github.com/BuceBrent/MOBPROG-IT252-react-w3schools',
  goal: ['IT Support Specialist', 'Network Engineer']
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
