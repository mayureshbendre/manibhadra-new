import { createContext, useContext, useEffect, useState } from "react";

export const THEMES = [
  { key: "onyx", label: "Onyx Gold", icon: "moon" },
  { key: "ivory", label: "Marble Ivory", icon: "sun" },
  { key: "emerald", label: "Emerald Slate", icon: "leaf" },
];

const ThemeContext = createContext({ theme: "onyx", setTheme: () => {} });

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => localStorage.getItem("mbs_theme") || "onyx");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("mbs_theme", theme);
  }, [theme]);

  const setTheme = (t) => setThemeState(t);
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
