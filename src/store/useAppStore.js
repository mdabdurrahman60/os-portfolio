import { create } from "zustand";

const useAppStore = create((set) => ({
  contextMenu: {
    visible: false,
    x: 0,
    y: 0,
    items: [],
  },

  startMenuOpen: false,

  theme: "dark",

  showContextMenu: (x, y, items) =>
    set({ contextMenu: { visible: true, x, y, items } }),

  hideContextMenu: () =>
    set({ contextMenu: { visible: false, x: 0, y: 0, items: [] } }),

  toggleStartMenu: () =>
    set((state) => ({ startMenuOpen: !state.startMenuOpen })),

  closeStartMenu: () => set({ startMenuOpen: false }),

  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
}));

export default useAppStore;