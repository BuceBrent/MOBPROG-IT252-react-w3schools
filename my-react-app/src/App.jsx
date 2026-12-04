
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
    <div className="App">
      <h1>Hello MOBPROG-IT252!</h1>
      <h2>Happy 2026 SOCIT FEST</h2>
      <h2>Have a good weekend and holiday</h2>
      <h3>My Name is Brent Yram P. Buce</h3>
    </div>
  );
}

export default App;
