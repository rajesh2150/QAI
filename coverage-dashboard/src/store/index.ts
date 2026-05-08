import { create } from 'zustand';
import type { CoverageSummary, Module } from '@/types';

interface CoverageStore {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  summary: CoverageSummary | null;
  setSummary: (summary: CoverageSummary) => void;
  modules: Module[];
  setModules: (modules: Module[]) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  selectedModule: Module | null;
  setSelectedModule: (module: Module | null) => void;
}

export const useCoverageStore = create<CoverageStore>((set) => ({
  isDarkMode: localStorage.getItem('darkMode') === 'true',
  toggleDarkMode: () =>
    set((state) => {
      const newValue = !state.isDarkMode;
      localStorage.setItem('darkMode', String(newValue));
      return { isDarkMode: newValue };
    }),
  summary: null,
  setSummary: (summary) => set({ summary }),
  modules: [],
  setModules: (modules) => set({ modules }),
  loading: false,
  setLoading: (loading) => set({ loading }),
  error: null,
  setError: (error) => set({ error }),
  selectedModule: null,
  setSelectedModule: (module) => set({ selectedModule: module }),
}));

