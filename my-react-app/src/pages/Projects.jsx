
import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const projects = [
    {
      title: "Personal Portfolio Website",
      category: "Web Development",
      description:
        "A responsive personal website featuring my profile, technical skills, and student projects.",
      technologies: ["React", "JavaScript", "CSS"],
    },
    {
      title: "Expense Tracker",
      category: "JavaScript Application",
      description:
        "An application that allows users to record, organize, and calculate their expenses.",
      technologies: ["HTML", "CSS", "Vanilla JavaScript"],
    },
    {
      title: "TechZone Computer Supplies",
      category: "Database Management",
      description:
        "A database design project for a computer accessories store, including customer, order, product, and payment records.",
      technologies: ["MySQL", "ERD", "Database Design"],
    },
    {
      title: "DSWD Donation Management",
      category: "Python Application",
      description:
        "A donation management application designed to organize records, inventory, and reporting activities.",
      technologies: ["Python", "Application Development"],
    },
    {
      title: "Bake'd Website",
      category: "Frontend Development",
      description:
        "A pastry business website featuring a product menu, gallery, and customer inquiry section.",
      technologies: ["HTML", "CSS", "Bootstrap"],
    },
  ];

  return (
    <>
      <Header />

      <main>
        <section className="projects-hero">
          <div className="container">
            <p className="section-label">MY WORK & EXPERIENCE</p>
            <h1 className="section-title">My Projects</h1>

            <p className="section-description">
              A collection of my academic activities, personal
              projects, and practical experiences in Information
              Technology.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  {...project}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Brent Yram Buce. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default Projects;

