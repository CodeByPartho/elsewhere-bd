"use client";

import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

type ShortlistState = {
  courses: string[];
  universities: string[];
};

type ShortlistContextValue = {
  savedCourses: string[];
  savedUniversities: string[];
  totalSaved: number;
  isSaved: (type: "course" | "university", slug: string) => boolean;
  toggleSave: (type: "course" | "university", slug: string) => void;
  clearAll: () => void;
};

const STORAGE_KEY = "elsewhere-bd-shortlist-v1";

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function ShortlistProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<ShortlistState>({
    courses: [],
    universities: [],
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ShortlistState>;
        setState({
          courses: Array.isArray(parsed.courses) ? parsed.courses : [],
          universities: Array.isArray(parsed.universities)
            ? parsed.universities
            : [],
        });
      }
    } catch {
      // Ignore storage read errors in restricted browsing contexts.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors.
    }
  }, [state, hydrated]);

  function isSaved(type: "course" | "university", slug: string) {
    return type === "course"
      ? state.courses.includes(slug)
      : state.universities.includes(slug);
  }

  function toggleSave(type: "course" | "university", slug: string) {
    setState((prev) => {
      const key = type === "course" ? "courses" : "universities";
      const list = prev[key];
      const nextList = list.includes(slug)
        ? list.filter((item) => item !== slug)
        : [...list, slug];
      return { ...prev, [key]: nextList };
    });
  }

  function clearAll() {
    setState({ courses: [], universities: [] });
  }

  return (
    <ShortlistContext.Provider
      value={{
        savedCourses: state.courses,
        savedUniversities: state.universities,
        totalSaved: state.courses.length + state.universities.length,
        isSaved,
        toggleSave,
        clearAll,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error("useShortlist must be used inside ShortlistProvider");
  }
  return ctx;
}
