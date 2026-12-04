
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";
import LegacyBadge from "../components/LegacyBadge";
import Modal from "../components/Modal";
import ContactForm from "../components/ContactForm";

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Python",
    "MySQL",
    "Bootstrap",
    "GitHub",
  ];

  const projects = [
    {
      title: "Personal Portfolio",
      category: "Web Development",
      description:
        "A personal portfolio website showcasing my background, skills, and development projects.",
      technologies: ["React", "CSS", "JavaScript"],
    },
    {
      title: "Expense Tracker",
      category: "JavaScript",
      description:
        "A simple expense tracking application that helps users organize and monitor expenses.",
      technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "TechZone Database",
      category: "Database Management",
      description:
        "A database project for a computer accessories store, organizing customers, orders, products, and payments.",
      technologies: ["MySQL", "Database Design"],
    },
  ];

  return (
    <>
      <Header />

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <LegacyBadge label="Information Technology Student" />

            <p className="hero-greeting">HELLO, I'M</p>

            <h1>
              Brent Yram <span>Buce.</span>
            </h1>

            <h2>IT Student & Aspiring Developer</h2>

            <p className="hero-description">
              I am an Information Technology student at Asia Pacific
              College who enjoys exploring technology, building
              websites, and learning new things in the world of IT.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work →
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <button
              className="text-button"
              onClick={() => setIsModalOpen(true)}
            >
              More About Me
            </button>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <p className="section-label">GET TO KNOW ME</p>
            <h2 className="section-title">About Me</h2>

            <p className="about-text">
              Hi! I'm Brent Yram Buce, an Information Technology
              student at Asia Pacific College. I am interested in
              web development, programming, and database management.

              I enjoy learning through hands-on activities and
              applying what I learn through academic projects.
              My goal is to continuously improve my technical
              knowledge and become a skilled IT professional.
            </p>

            <button
              className="secondary-button"
              onClick={() => setIsModalOpen(true)}
            >
              Read More
            </button>
          </div>
        </section>

        <section id="skills" className="alternate-section">
          <div className="container">
            <p className="section-label">WHAT I WORK WITH</p>
            <h2 className="section-title">Technical Skills</h2>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-item" key={skill}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <p className="section-label">MY RECENT WORK</p>
            <h2 className="section-title">Featured Projects</h2>

            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  {...project}
                />
              ))}
            </div>

            <Link to="/projects" className="primary-button">
              View All Projects →
            </Link>
          </div>
        </section>

        <section id="contact" className="alternate-section">
          <div className="container contact-layout">
            <div>
              <p className="section-label">LET'S CONNECT</p>
              <h2 className="section-title">Get In Touch</h2>

              <p className="section-description">
                Have a question, project idea, or opportunity?
                Feel free to reach out. I'd be happy to connect!
              </p>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Brent Yram Buce. All Rights Reserved.</p>
        <p>Built with React and JavaScript.</p>
      </footer>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="A Little More About Me"
      >
        <p>
          I'm Brent, an IT student who enjoys technology,
          web development, gaming, and music. I believe in
          continuous learning and improving through experience.
        </p>
      </Modal>
    </>
  );
}

export default Home;

