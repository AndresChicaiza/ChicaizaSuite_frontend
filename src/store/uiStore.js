import { create } from 'zustand';

const useUiStore = create((set) => ({
  activeModule: 'Informes', // Default module
  setActiveModule: (moduleName) => set({ activeModule: moduleName }),
}));

export default useUiStore;
