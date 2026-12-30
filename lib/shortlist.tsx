"use client";

import {
  createContext,
  PropsWithChildren,
  useCallback,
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

const STORAGE_KEY = "overseas-mentor-shortlist-v1";
const LEGACY_STORAGE_KEY = "elsewhere-bd-shortlist-v2";

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

function readStorage(): ShortlistState {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return { courses: [], universities: [] };
    const parsed = JSON.parse(raw) as Partial<ShortlistState>;
    return {
      courses: Array.isArray(parsed.courses) ? parsed.courses : [],
      universities: Array.isArray(parsed.universities) ? parsed.universities : [],
    };
  } catch {
    return { courses: [], universities: [] };
  }
}

export function ShortlistProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<ShortlistState>({
    courses: [],
    universities: [],
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStorage());
    setHydrated(true);

    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) {
        setState(readStorage());
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore restricted storage mode
    }
  }, [state, hydrated]);

  const isSaved = useCallback(
    (type: "course" | "university", slug: string) =>
      type === "course"
        ? state.courses.includes(slug)
        : state.universities.includes(slug),
    [state.courses, state.universities]
  );

  const toggleSave = useCallback((type: "course" | "university", slug: string) => {
    setState((prev) => {
      const key = type === "course" ? "courses" : "universities";
      const list = prev[key];
      const nextList = list.includes(slug)
        ? list.filter((item) => item !== slug)
        : [...list, slug];
      return { ...prev, [key]: nextList };
    });
  }, []);

  const clearAll = useCallback(() => {
    setState({ courses: [], universities: [] });
  }, []);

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
