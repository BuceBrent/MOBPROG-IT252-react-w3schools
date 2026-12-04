import { createContext, useContext, useEffect, useReducer } from 'react';

const ThemeContext = createContext(null);

function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE': return { mode: state.mode === 'light' ? 'dark' : 'light' };
    case 'SET':    return { mode: action.payload };
    default:       throw new Error(`Unknown action: ${action.type}`);
  }
}

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, { mode: 'light' }, (init) => {
    try { return { mode: localStorage.getItem('theme') || init.mode }; } catch { return init; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = state.mode;
    try { localStorage.setItem('theme', state.mode); } catch {}
  }, [state.mode]);

  return <ThemeContext.Provider value={{ ...state, dispatch }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
};
