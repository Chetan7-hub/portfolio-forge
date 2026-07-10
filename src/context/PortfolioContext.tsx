import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { PortfolioData, Profile, Skill, Project, Experience, Education, Certificate, Achievement, ThemeSettings } from '../types';
import { DEFAULT_PORTFOLIO } from '../data/defaultData';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export interface ConfirmModalState {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel?: () => void;
}

interface PortfolioContextProps {
  portfolio: PortfolioData;
  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Confirmation Dialog
  confirm: (options: { title: string; message: string; onConfirm: () => void }) => void;
  confirmState: ConfirmModalState;
  closeConfirm: () => void;

  // Profile
  updateProfile: (profile: Partial<Profile>) => void;

  // Skills
  addSkill: (skill: Omit<Skill, 'id'>) => void;
  updateSkill: (id: string, updated: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;

  // Projects
  addProject: (project: Omit<Project, 'id' | 'order'>) => void;
  updateProject: (id: string, updated: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  reorderProjects: (draggedId: string, targetId: string) => void;

  // Experience
  addExperience: (exp: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, updated: Partial<Experience>) => void;
  deleteExperience: (id: string) => void;

  // Education
  addEducation: (edu: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, updated: Partial<Education>) => void;
  deleteEducation: (id: string) => void;

  // Certificates
  addCertificate: (cert: Omit<Certificate, 'id'>) => void;
  updateCertificate: (id: string, updated: Partial<Certificate>) => void;
  deleteCertificate: (id: string) => void;

  // Achievements
  addAchievement: (ach: Omit<Achievement, 'id'>) => void;
  updateAchievement: (id: string, updated: Partial<Achievement>) => void;
  deleteAchievement: (id: string) => void;

  // Theme Settings
  updateThemeSettings: (settings: Partial<ThemeSettings>) => void;
  
  // General
  resetToDefault: () => void;
  isSaving: boolean;

  // History Undo/Redo
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const PortfolioContext = createContext<PortfolioContextProps | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem('portfolioforge_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure structure is correct
        return { ...DEFAULT_PORTFOLIO, ...parsed };
      } catch (e) {
        console.error("Error reading localStorage, using defaults", e);
        return DEFAULT_PORTFOLIO;
      }
    }
    return DEFAULT_PORTFOLIO;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [confirmState, setConfirmState] = useState<ConfirmModalState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const [history, setHistory] = useState<{ past: PortfolioData[]; future: PortfolioData[] }>({
    past: [],
    future: []
  });

  const transactionActiveRef = useRef<boolean>(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Push copy to past state stack
  const pushSnapshot = (stateToSave: PortfolioData) => {
    setHistory((prev) => ({
      past: [...prev.past.slice(-49), JSON.parse(JSON.stringify(stateToSave))],
      future: []
    }));
  };

  // Custom portfolio state updater that manages history
  const updatePortfolioWithHistory = (
    next: PortfolioData | ((prev: PortfolioData) => PortfolioData),
    forceImmediate = false
  ) => {
    setPortfolio((current) => {
      const resolvedNext = typeof next === 'function' ? next(current) : next;
      if (JSON.stringify(current) === JSON.stringify(resolvedNext)) {
        return current;
      }

      if (forceImmediate) {
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = null;
        }
        transactionActiveRef.current = false;
        pushSnapshot(current);
      } else {
        if (!transactionActiveRef.current) {
          pushSnapshot(current);
          transactionActiveRef.current = true;
        }

        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
        debounceTimerRef.current = setTimeout(() => {
          transactionActiveRef.current = false;
          debounceTimerRef.current = null;
        }, 1200);
      }

      return resolvedNext;
    });
  };

  const undo = () => {
    if (history.past.length === 0) return;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    transactionActiveRef.current = false;

    const previous = history.past[history.past.length - 1];
    const current = portfolio;

    setPortfolio(previous);
    setHistory((prev) => ({
      past: prev.past.slice(0, -1),
      future: [JSON.parse(JSON.stringify(current)), ...prev.future]
    }));
    addToast("Undo successful!", "info");
  };

  const redo = () => {
    if (history.future.length === 0) return;

    const next = history.future[0];
    const current = portfolio;

    setPortfolio(next);
    setHistory((prev) => ({
      past: [...prev.past, JSON.parse(JSON.stringify(current))],
      future: prev.future.slice(1)
    }));
    addToast("Redo successful!", "info");
  };

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  // Shortcuts ref mapping to always have fresh state bindings without event thrashes
  const undoRef = useRef(undo);
  const redoRef = useRef(redo);
  useEffect(() => {
    undoRef.current = undo;
    redoRef.current = redo;
  });

  // Undo/Redo keyboard shortcuts
  useEffect(() => {
    const handleUndoRedoShortcuts = (e: KeyboardEvent) => {
      const isCtrl = e.ctrlKey || e.metaKey;
      if (isCtrl && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redoRef.current();
        } else {
          undoRef.current();
        }
      } else if (isCtrl && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redoRef.current();
      }
    };

    window.addEventListener('keydown', handleUndoRedoShortcuts);
    return () => window.removeEventListener('keydown', handleUndoRedoShortcuts);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const lastSavedString = useRef(JSON.stringify(portfolio));

  // Save to localStorage (Autosave every 3 seconds if changed)
  useEffect(() => {
    const interval = setInterval(() => {
      const currentString = JSON.stringify(portfolio);
      if (currentString !== lastSavedString.current) {
        setIsSaving(true);
        localStorage.setItem('portfolioforge_data', currentString);
        lastSavedString.current = currentString;
        setTimeout(() => {
          setIsSaving(false);
          addToast("Autosaved successfully!", "success");
        }, 800);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [portfolio]);

  // Handle Ctrl+S keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        setIsSaving(true);
        localStorage.setItem('portfolioforge_data', JSON.stringify(portfolio));
        lastSavedString.current = JSON.stringify(portfolio);
        setTimeout(() => {
          setIsSaving(false);
          addToast("Portfolio saved! (Ctrl + S)", "success");
        }, 500);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [portfolio]);

  // Sync dark mode class with root html element
  useEffect(() => {
    if (portfolio.themeSettings.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [portfolio.themeSettings.isDarkMode]);

  // Toast Management
  const addToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Confirmation modal
  const confirm = (options: { title: string; message: string; onConfirm: () => void }) => {
    setConfirmState({
      isOpen: true,
      title: options.title,
      message: options.message,
      onConfirm: () => {
        options.onConfirm();
        closeConfirm();
      },
    });
  };

  const closeConfirm = () => {
    setConfirmState((prev) => ({ ...prev, isOpen: false }));
  };

  // Profile Operations
  const updateProfile = (profileUpdate: Partial<Profile>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...profileUpdate },
    }), false);
  };

  // Skills Operations
  const addSkill = (newSkill: Omit<Skill, 'id'>) => {
    const id = 'skill_' + Math.random().toString(36).substr(2, 9);
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      skills: [...prev.skills, { ...newSkill, id }],
    }), true);
    addToast(`Skill "${newSkill.name}" added!`, "success");
  };

  const updateSkill = (id: string, updated: Partial<Skill>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...updated } : s)),
    }), false);
  };

  const deleteSkill = (id: string) => {
    const skillName = portfolio.skills.find((s) => s.id === id)?.name || "Skill";
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }), true);
    addToast(`Deleted skill "${skillName}"`, "warning");
  };

  // Projects Operations
  const addProject = (newProject: Omit<Project, 'id' | 'order'>) => {
    const id = 'proj_' + Math.random().toString(36).substr(2, 9);
    const order = portfolio.projects.length + 1;
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      projects: [...prev.projects, { ...newProject, id, order }],
    }), true);
    addToast(`Project "${newProject.title}" added!`, "success");
  };

  const updateProject = (id: string, updated: Partial<Project>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updated } : p)),
    }), true);
  };

  const deleteProject = (id: string) => {
    const projName = portfolio.projects.find((p) => p.id === id)?.title || "Project";
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }), true);
    addToast(`Deleted project "${projName}"`, "warning");
  };

  const reorderProjects = (draggedId: string, targetId: string) => {
    const list = [...portfolio.projects];
    const draggedIdx = list.findIndex((p) => p.id === draggedId);
    const targetIdx = list.findIndex((p) => p.id === targetId);
    
    if (draggedIdx === -1 || targetIdx === -1) return;
    
    const [draggedItem] = list.splice(draggedIdx, 1);
    list.splice(targetIdx, 0, draggedItem);
    
    // Re-assign orders
    const updated = list.map((item, idx) => ({ ...item, order: idx + 1 }));
    updatePortfolioWithHistory((prev) => ({ ...prev, projects: updated }), true);
    addToast("Projects reordered!", "info");
  };

  // Experience Operations
  const addExperience = (newExp: Omit<Experience, 'id'>) => {
    const id = 'exp_' + Math.random().toString(36).substr(2, 9);
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      experience: [...prev.experience, { ...newExp, id }],
    }), true);
    addToast(`Experience at "${newExp.company}" added!`, "success");
  };

  const updateExperience = (id: string, updated: Partial<Experience>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, ...updated } : e)),
    }), true);
  };

  const deleteExperience = (id: string) => {
    const company = portfolio.experience.find((e) => e.id === id)?.company || "Experience";
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== id),
    }), true);
    addToast(`Deleted experience at "${company}"`, "warning");
  };

  // Education Operations
  const addEducation = (newEdu: Omit<Education, 'id'>) => {
    const id = 'edu_' + Math.random().toString(36).substr(2, 9);
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      education: [...prev.education, { ...newEdu, id }],
    }), true);
    addToast(`Education at "${newEdu.college}" added!`, "success");
  };

  const updateEducation = (id: string, updated: Partial<Education>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...updated } : e)),
    }), true);
  };

  const deleteEducation = (id: string) => {
    const college = portfolio.education.find((e) => e.id === id)?.college || "Education";
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }), true);
    addToast(`Deleted education at "${college}"`, "warning");
  };

  // Certificates Operations
  const addCertificate = (newCert: Omit<Certificate, 'id'>) => {
    const id = 'cert_' + Math.random().toString(36).substr(2, 9);
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      certificates: [...prev.certificates, { ...newCert, id }],
    }), true);
    addToast(`Certificate "${newCert.title}" added!`, "success");
  };

  const updateCertificate = (id: string, updated: Partial<Certificate>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c) => (c.id === id ? { ...c, ...updated } : c)),
    }), true);
  };

  const deleteCertificate = (id: string) => {
    const certName = portfolio.certificates.find((c) => c.id === id)?.title || "Certificate";
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((c) => c.id !== id),
    }), true);
    addToast(`Deleted certificate "${certName}"`, "warning");
  };

  // Achievements Operations
  const addAchievement = (newAch: Omit<Achievement, 'id'>) => {
    const id = 'ach_' + Math.random().toString(36).substr(2, 9);
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      achievements: [...prev.achievements, { ...newAch, id }],
    }), true);
    addToast(`Achievement "${newAch.title}" added!`, "success");
  };

  const updateAchievement = (id: string, updated: Partial<Achievement>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      achievements: prev.achievements.map((a) => (a.id === id ? { ...a, ...updated } : a)),
    }), true);
  };

  const deleteAchievement = (id: string) => {
    const achName = portfolio.achievements.find((a) => a.id === id)?.title || "Achievement";
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }), true);
    addToast(`Deleted achievement "${achName}"`, "warning");
  };

  // Theme Settings Operations
  const updateThemeSettings = (settingsUpdate: Partial<ThemeSettings>) => {
    updatePortfolioWithHistory((prev) => ({
      ...prev,
      themeSettings: { ...prev.themeSettings, ...settingsUpdate },
    }), true);
  };

  // Reset Operation
  const resetToDefault = () => {
    updatePortfolioWithHistory(DEFAULT_PORTFOLIO, true);
    localStorage.setItem('portfolioforge_data', JSON.stringify(DEFAULT_PORTFOLIO));
    lastSavedString.current = JSON.stringify(DEFAULT_PORTFOLIO);
    addToast("Reset all fields to brutalist template defaults!", "info");
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        toasts,
        addToast,
        removeToast,
        confirm,
        confirmState,
        closeConfirm,
        updateProfile,
        addSkill,
        updateSkill,
        deleteSkill,
        addProject,
        updateProject,
        deleteProject,
        reorderProjects,
        addExperience,
        updateExperience,
        deleteExperience,
        addEducation,
        updateEducation,
        deleteEducation,
        addCertificate,
        updateCertificate,
        deleteCertificate,
        addAchievement,
        updateAchievement,
        deleteAchievement,
        updateThemeSettings,
        resetToDefault,
        isSaving,
        undo,
        redo,
        canUndo,
        canRedo,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
