import { create } from "zustand";

let zCounter = 100;

const useWindowStore = create((set, get) => ({
  windows: {},
  activeWindowId: null,

  openWindow: ({ id, type, title, icon, data, width = 680, height = 480 }) => {
    const { windows } = get();
    const offset = Object.keys(windows).length * 30;

    if (windows[id]) {
      get().restoreWindow(id);
      get().bringToFront(id);
      return;
    }

    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          id,
          type,
          title,
          icon,
          data,
          width,
          height,
          x: 80 + offset,
          y: 60 + offset,
          zIndex: ++zCounter,
          minimized: false,
          maximized: false,
          prevBounds: null,
        },
      },
      activeWindowId: id,
    }));
  },

  closeWindow: (id) =>
    set((state) => {
      const updated = { ...state.windows };
      delete updated[id];
      const remaining = Object.keys(updated);
      return {
        windows: updated,
        activeWindowId: remaining.length
          ? remaining[remaining.length - 1]
          : null,
      };
    }),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], minimized: true },
      },
      activeWindowId: null,
    })),

  restoreWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], minimized: false },
      },
      activeWindowId: id,
    })),

  maximizeWindow: (id, desktopBounds) => {
    const win = get().windows[id];
    if (!win) return;

    if (win.maximized) {
      set((state) => ({
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            maximized: false,
            x: win.prevBounds.x,
            y: win.prevBounds.y,
            width: win.prevBounds.width,
            height: win.prevBounds.height,
            prevBounds: null,
          },
        },
      }));
    } else {
      set((state) => ({
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            maximized: true,
            prevBounds: { x: win.x, y: win.y, width: win.width, height: win.height },
            x: 0,
            y: desktopBounds?.offsetY ?? 0,
            width: desktopBounds?.width ?? window.innerWidth,
            height: desktopBounds?.height ?? window.innerHeight,
          },
        },
      }));
    }
  },

  bringToFront: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], zIndex: ++zCounter },
      },
      activeWindowId: id,
    })),

  updatePosition: (id, x, y) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], x, y },
      },
    })),

  updateSize: (id, width, height) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], width, height },
      },
    })),
}));

export default useWindowStore;