"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { setSoundEnabled as setAudioEngineEnabled, playToggle } from "@/lib/sound";

export type Theme = "system" | "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme, origin?: { x: number; y: number }) => void;
  soundOn: boolean;
  toggleSound: () => void;
}

const defaultContext: ThemeContextType = {
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => {},
  soundOn: true,
  toggleSound: () => {},
};

const ThemeContext = createContext<ThemeContextType>(defaultContext);

function resolveMode(t: Theme): "light" | "dark" {
  if (t === "system") {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return t;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
  const [soundOn, setSoundOn] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedTheme = localStorage.getItem("theme") as Theme | null;
    const initialTheme: Theme =
      storedTheme === "light" || storedTheme === "dark" || storedTheme === "system"
        ? storedTheme
        : "system";
    setThemeState(initialTheme);
    const resolved = resolveMode(initialTheme);
    setResolvedTheme(resolved);
    document.documentElement.classList.toggle("dark", resolved === "dark");

    const storedSound = localStorage.getItem("portyob-sound");
    const enabled = storedSound !== "off";
    setSoundOn(enabled);
    setAudioEngineEnabled(enabled);
  }, []);

  useEffect(() => {
    if (!mounted || theme !== "system") return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      const resolved = e.matches ? "dark" : "light";
      setResolvedTheme(resolved);
      document.documentElement.classList.toggle("dark", resolved === "dark");
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme, mounted]);

  const setTheme = useCallback(
    (nextTheme: Theme, origin?: { x: number; y: number }) => {
      const nextResolved = resolveMode(nextTheme);
      const applyDOM = () => {
        setThemeState(nextTheme);
        setResolvedTheme(nextResolved);
        document.documentElement.classList.toggle("dark", nextResolved === "dark");
        localStorage.setItem("theme", nextTheme);
      };

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      // Authentic bryllim.com View Transitions circular clip-path reveal from button center
      if (!prefersReduced && origin && typeof docWithVT.startViewTransition === "function") {
        const maxRadius = Math.hypot(
          Math.max(origin.x, window.innerWidth - origin.x),
          Math.max(origin.y, window.innerHeight - origin.y)
        );
        const transition = docWithVT.startViewTransition(applyDOM);
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${origin.x}px ${origin.y}px)`,
                  `circle(${maxRadius}px at ${origin.x}px ${origin.y}px)`,
                ],
              },
              {
                duration: 540,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});
      } else {
        document.documentElement.classList.add("theme-anim");
        applyDOM();
        window.setTimeout(() => {
          document.documentElement.classList.remove("theme-anim");
        }, 520);
      }
    },
    []
  );

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setAudioEngineEnabled(next);
      localStorage.setItem("portyob-sound", next ? "on" : "off");
      if (next) playToggle();
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme, setTheme, soundOn, toggleSound }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
