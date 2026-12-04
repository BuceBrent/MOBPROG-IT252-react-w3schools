
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Suspense,
  lazy,
  useEffect,
  useTransition,
} from "react";

import withLogger from "./hoc/withLogger";

const Home = lazy(() =>
  import("./pages/Home").then((module) => ({
    default: withLogger(module.default, "Home Page"),
  }))
);

const Projects = lazy(() =>
  import("./pages/Projects").then((module) => ({
    default: withLogger(module.default, "Projects Page"),
  }))
);

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  function handleNavigation(path) {
    startTransition(() => {
      navigate(path);
    });
  }

  return (
    <>
      {isPending && <div className="loading-bar"></div>}

      <div className="route-navigation">
        <button onClick={() => handleNavigation("/")}>
          Home
        </button>

        <button onClick={() => handleNavigation("/projects")}>
          Projects
        </button>
      </div>

      <Suspense
        fallback={
          <div className="loading-screen">
            <h2>Loading Portfolio...</h2>
            <p>Please wait.</p>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="*"
            element={
              <div className="loading-screen">
                <h2>404 - Page Not Found</h2>
                <button
                  className="primary-button"
                  onClick={() => handleNavigation("/")}
                >
                  Return Home
                </button>
              </div>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
