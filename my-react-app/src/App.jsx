
import React, { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: "Personal Portfolio",
      description: "A responsive personal website showcasing my background, skills, and projects.",
      tech: "React • CSS • JavaScript",
    },
    {
      title: "Expense Tracker",
      description: "A simple application for tracking expenses and managing personal finances.",
      tech: "HTML • CSS • JavaScript",
    },
    {
      title: "Bake'd Website",
      description: "A pastry business website featuring products, prices, and an inquiry section.",
      tech: "HTML • Bootstrap • JavaScript",
    },
  ];

  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Bootstrap",
    "MySQL",
    "Python",
    "GitHub",
  ];

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">
          BB<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="greeting">HELLO, WELCOME TO MY PORTFOLIO</p>

            <h1>
              I'm <span>Brent Yram Buce</span>
            </h1>

            <h2>Information Technology Student</h2>

            <p className="hero-description">
              I am an aspiring IT professional interested in web development,
              technology, and creating useful digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary-btn">
                View My Projects
              </a>
              <a href="#contact" className="btn secondary-btn">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-circle">
              <span>BB</span>
            </div>
            <p>BS Information Technology</p>
            <p>Asia Pacific College</p>
          </div>
        </section>

        <section id="about" className="section">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About Me</h2>

          <div className="about-content">
            <p>
              Hi! I'm Brent Yram Buce, a Bachelor of Science in Information
              Technology student at Asia Pacific College. I enjoy learning
              about technology and developing my skills in programming and
              web development.
            </p>

            <p>
              Outside academics, I enjoy playing video games, playing guitar,
              and spending time with my family. I am continuously learning
              and looking forward to improving my abilities as an IT student.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>My Skills</h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <p className="section-label">MY RECENT WORK</p>
          <h2>Featured Projects</h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-number">
                  0{index + 1}
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Get In Touch</h2>

          <p>
            Have a question or want to connect? Feel free to reach out.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="btn primary-btn"
          >
            Send Me an Email
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Brent Yram Buce. All rights reserved.</p>
        <p>Designed and developed with React.</p>
      </footer>
    </div>
  );
}

export default App;
