import { useEffect, useState } from "react";
import {
  LESSONS,
  TOTAL_COURSE_HOURS,
  PROJECT_MILESTONES,
  FINAL_PROJECT_REQUIREMENTS,
  PRESENTATION_CHECKLIST
} from "./data/courseData";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LessonView from "./components/LessonView";
import HomePage from "./pages/HomePage";
import RoadmapPage from "./pages/RoadmapPage";
import ProjectPage from "./pages/ProjectPage";
import FinalProjectPage from "./pages/FinalProjectPage";

const STORAGE_KEY = "reactpath120_progress_v1";

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const saved = loadSavedState();

  const [currentPage, setCurrentPage] = useState("home");
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("reactpath120_theme") || "light";
    } catch {
      return "light";
    }
  });
  const [currentLessonId, setCurrentLessonId] = useState(saved.currentLessonId || 1);
  const [completedLessons, setCompletedLessons] = useState(saved.completedLessons || []);
  const [lessonChecklists, setLessonChecklists] = useState(saved.lessonChecklists || {});
  const [checkedPresentation, setCheckedPresentation] = useState(
    saved.checkedPresentation || []
  );

  const [lessonCodeMap, setLessonCodeMap] = useState(() => {
    const map = {};
    for (const lesson of LESSONS) {
      map[lesson.id] = { ...lesson.files };
    }
    return map;
  });

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("reactpath120_theme", theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentLessonId,
          completedLessons,
          lessonChecklists,
          checkedPresentation
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [currentLessonId, completedLessons, lessonChecklists, checkedPresentation]);

  const currentLesson = LESSONS.find((l) => l.id === currentLessonId) || LESSONS[0];
  const nextLesson =
    LESSONS.find((l) => !completedLessons.includes(l.id)) || LESSONS[LESSONS.length - 1];

  const handleOpenLesson = (lessonId) => {
    setCurrentLessonId(lessonId);
    setCurrentPage("lesson");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleComplete = (lessonId) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleToggleChecklistItem = (lessonId, itemIdx) => {
    setLessonChecklists((prev) => {
      const current = prev[lessonId] || [];
      const updated = current.includes(itemIdx)
        ? current.filter((i) => i !== itemIdx)
        : [...current, itemIdx];
      return { ...prev, [lessonId]: updated };
    });
  };

  const handleTogglePresentationItem = (itemIdx) => {
    setCheckedPresentation((prev) =>
      prev.includes(itemIdx) ? prev.filter((i) => i !== itemIdx) : [...prev, itemIdx]
    );
  };

  const handleChangeCode = (fileKey, value) => {
    setLessonCodeMap((prev) => ({
      ...prev,
      [currentLesson.id]: {
        ...prev[currentLesson.id],
        [fileKey]: value
      }
    }));
  };

  const handleResetCode = () => {
    setLessonCodeMap((prev) => ({
      ...prev,
      [currentLesson.id]: { ...currentLesson.files }
    }));
  };

  const handleResetProgress = () => {
    setCompletedLessons([]);
    setLessonChecklists({});
    setCheckedPresentation([]);
    setCurrentLessonId(1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        completedCount={completedLessons.length}
        totalCount={LESSONS.length}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />

      <main className="flex-1">
        {currentPage === "home" && (
          <HomePage
            totalHours={TOTAL_COURSE_HOURS}
            totalLessons={LESSONS.length}
            completedCount={completedLessons.length}
            nextLesson={nextLesson}
            onStartLearning={handleOpenLesson}
            onOpenRoadmap={() => setCurrentPage("roadmap")}
          />
        )}

        {currentPage === "roadmap" && (
          <RoadmapPage
            lessons={LESSONS}
            completedLessons={completedLessons}
            currentLessonId={currentLessonId}
            onOpenLesson={handleOpenLesson}
            onToggleComplete={handleToggleComplete}
          />
        )}

        {currentPage === "lesson" && (
          <LessonView
            lesson={currentLesson}
            totalLessons={LESSONS.length}
            completedLessons={completedLessons}
            isCompleted={completedLessons.includes(currentLesson.id)}
            onToggleComplete={handleToggleComplete}
            checkedItems={lessonChecklists[currentLesson.id] || []}
            onToggleChecklistItem={handleToggleChecklistItem}
            code={lessonCodeMap[currentLesson.id] || currentLesson.files}
            onChangeCode={handleChangeCode}
            onResetCode={handleResetCode}
            onPrev={() => handleOpenLesson(Math.max(1, currentLesson.id - 1))}
            onNext={() => handleOpenLesson(Math.min(LESSONS.length, currentLesson.id + 1))}
            onSelectLesson={handleOpenLesson}
          />
        )}

        {currentPage === "project" && (
          <ProjectPage
            lessons={LESSONS}
            milestones={PROJECT_MILESTONES}
            onOpenLesson={handleOpenLesson}
          />
        )}

        {currentPage === "final" && (
          <FinalProjectPage
            requirements={FINAL_PROJECT_REQUIREMENTS}
            presentationChecklist={PRESENTATION_CHECKLIST}
            checkedPresentation={checkedPresentation}
            onTogglePresentationItem={handleTogglePresentationItem}
            onOpenCapstoneLesson={() => handleOpenLesson(21)}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </div>
  );
}
