import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useTransition,
  useContext,
  Suspense,
  lazy,
} from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import withLogger from './hoc/withLogger';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const projects = [
  {
    id: 1,
    title: 'Throttle Therapy Motorbike Travel Blog',
    course: 'WEBPROG',
    techStack: ['HTML5', 'CSS3 Grid', 'Flexbox'],
    isCompleted: true,
  },
  {
    id: 2,
    title: 'Navig8 IT Career Roadmap',
    course: 'USERDES',
    techStack: ['HTML5', 'CSS3', 'Bootstrap 5'],
    isCompleted: true,
  },
  {
    id: 3,
    title: 'APC Student Portfolio Lab',
    course: 'MOBPROG',
    techStack: ['React', 'Sass', 'Vite'],
    isCompleted: false,
  },
];

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.title = state.darkMode
      ? 'APC Portfolio (Dark)'
      : 'APC Portfolio (Light)';
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => (filter === 'ALL' ? true : p.isCompleted));
  }, [filter]);

  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div
      style={{
        backgroundColor: state.darkMode ? '#121212' : '#f9f9f9',
        color: state.darkMode ? '#ffffff' : '#121212',
        minHeight: '100vh',
      }}
    >
      <LegacyBadge />

      <nav className={headerStyles.navbar}>
        <h2>Rhona-Mae Prudenciado | APC</h2>
        <div>
          <Link
            to="/"
            style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}
          >
            Projects
          </Link>
          <Link
            to="/contact"
            style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            style={{
              backgroundColor: '#f2a900',
              color: '#003366',
              borderColor: '#f2a900',
              fontWeight: 700,
            }}
          >
            {state.darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div style={{ marginBottom: '1rem' }}>
                  <button
                    type="button"
                    onClick={() => handleFilterChange('ALL')}
                  >
                    All Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFilterChange('COMPLETED')}
                    style={{ marginLeft: '10px' }}
                  >
                    Completed Only
                  </button>
                  {isPending && <span> Filtering...</span>}
                </div>

                <div className="project-grid">
                  {filteredProjects.map((proj) => (
                    <LoggedProjectCard
                      key={proj.id}
                      {...proj}
                      onSelect={handleSelectProject}
                    />
                  ))}
                </div>
              </>
            }
          />

          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}