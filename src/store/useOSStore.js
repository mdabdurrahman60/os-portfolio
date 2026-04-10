import { create } from "zustand";

const useOSStore = create((set) => ({
  selectedOS: null,
  phase: "selection", // "selection" | "boot" | "desktop"

  setSelectedOS: (os) => set({ selectedOS: os }),
  setPhase: (phase) => set({ phase }),
  reset: () => set({ selectedOS: null, phase: "selection" }),
}));

export default useOSStore;