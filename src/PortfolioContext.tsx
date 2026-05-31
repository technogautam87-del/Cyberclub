/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { ActivityBlock, ProjectItem, QuizQuestion, Activity } from "./types";
import { ACTIVITY_BLOCKS, PROJECT_GALLERY, QUIZ_QUESTIONS } from "./data";

interface PortfolioContextType {
  blocks: ActivityBlock[];
  projects: ProjectItem[];
  quizzes: QuizQuestion[];
  isAdmin: boolean;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  updateBlock: (blockId: string, updatedBlock: Partial<ActivityBlock>) => void;
  addActivity: (blockId: string, newActivity: Omit<Activity, "id">) => void;
  updateActivity: (blockId: string, activityId: string, updatedActivity: Partial<Activity>) => void;
  deleteActivity: (blockId: string, activityId: string) => void;
  addProject: (newProject: Omit<ProjectItem, "id">) => void;
  updateProject: (projectId: string, updatedProject: Partial<ProjectItem>) => void;
  deleteProject: (projectId: string) => void;
  addQuizQuestion: (newQuestion: Omit<QuizQuestion, "id">) => void;
  updateQuizQuestion: (questionId: number, updatedQuestion: Partial<QuizQuestion>) => void;
  deleteQuizQuestion: (questionId: number) => void;
  resetToDefaults: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [blocks, setBlocks] = useState<ActivityBlock[]>(() => {
    const saved = localStorage.getItem("pmshri_blocks");
    return saved ? JSON.parse(saved) : ACTIVITY_BLOCKS;
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem("pmshri_projects");
    return saved ? JSON.parse(saved) : PROJECT_GALLERY;
  });

  const [quizzes, setQuizzes] = useState<QuizQuestion[]>(() => {
    const saved = localStorage.getItem("pmshri_quizzes");
    return saved ? JSON.parse(saved) : QUIZ_QUESTIONS;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem("pmshri_is_admin") === "true";
  });

  useEffect(() => {
    localStorage.setItem("pmshri_blocks", JSON.stringify(blocks));
  }, [blocks]);

  useEffect(() => {
    localStorage.setItem("pmshri_projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("pmshri_quizzes", JSON.stringify(quizzes));
  }, [quizzes]);

  const loginAdmin = (password: string): boolean => {
    // Elegant standard school-level master passcode
    if (password === "pmshri" || password === "pmshri123" || password === "admin") {
      setIsAdmin(true);
      localStorage.setItem("pmshri_is_admin", "true");
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    localStorage.removeItem("pmshri_is_admin");
  };

  const updateBlock = (blockId: string, updatedBlock: Partial<ActivityBlock>) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === blockId ? { ...b, ...updatedBlock } : b))
    );
  };

  const addActivity = (blockId: string, newActivity: Omit<Activity, "id">) => {
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id === blockId) {
          const generatedId = `act_${Date.now()}`;
          return {
            ...b,
            activities: [...b.activities, { ...newActivity, id: generatedId }],
          };
        }
        return b;
      })
    );
  };

  const updateActivity = (blockId: string, activityId: string, updatedActivity: Partial<Activity>) => {
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id === blockId) {
          return {
            ...b,
            activities: b.activities.map((act) =>
              act.id === activityId ? { ...act, ...updatedActivity } : act
            ),
          };
        }
        return b;
      })
    );
  };

  const deleteActivity = (blockId: string, activityId: string) => {
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id === blockId) {
          return {
            ...b,
            activities: b.activities.filter((act) => act.id !== activityId),
          };
        }
        return b;
      })
    );
  };

  const addProject = (newProject: Omit<ProjectItem, "id">) => {
    const generatedId = `proj_${Date.now()}`;
    setProjects((prev) => [
      ...prev,
      {
        ...newProject,
        id: generatedId,
        likes: newProject.likes || 0,
        stars: newProject.stars || 0,
      } as ProjectItem,
    ]);
  };

  const updateProject = (projectId: string, updatedProject: Partial<ProjectItem>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, ...updatedProject } : p))
    );
  };

  const deleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
  };

  const addQuizQuestion = (newQuestion: Omit<QuizQuestion, "id">) => {
    const maxId = quizzes.reduce((max, cur) => (cur.id > max ? cur.id : max), 0);
    setQuizzes((prev) => [
      ...prev,
      {
        ...newQuestion,
        id: maxId + 1,
      },
    ]);
  };

  const updateQuizQuestion = (questionId: number, updatedQuestion: Partial<QuizQuestion>) => {
    setQuizzes((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, ...updatedQuestion } : q))
    );
  };

  const deleteQuizQuestion = (questionId: number) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== questionId));
  };

  const resetToDefaults = () => {
    setBlocks(ACTIVITY_BLOCKS);
    setProjects(PROJECT_GALLERY);
    setQuizzes(QUIZ_QUESTIONS);
    localStorage.removeItem("pmshri_blocks");
    localStorage.removeItem("pmshri_projects");
    localStorage.removeItem("pmshri_quizzes");
  };

  return (
    <PortfolioContext.Provider
      value={{
        blocks,
        projects,
        quizzes,
        isAdmin,
        loginAdmin,
        logoutAdmin,
        updateBlock,
        addActivity,
        updateActivity,
        deleteActivity,
        addProject,
        updateProject,
        deleteProject,
        addQuizQuestion,
        updateQuizQuestion,
        deleteQuizQuestion,
        resetToDefaults,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
