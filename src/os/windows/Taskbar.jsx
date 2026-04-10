import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useWindowStore from "../../store/useWindowStore";
import useOSStore from "../../store/useOSStore";
import { WinClock } from "../../components/shared/Clock";
import StartMenu from "./StartMenu";

const Taskbar = ({ onLaunch }) => {
  const { windows, restoreWindow, minimizeWindow, bringToFront, activeWindowId } =
    useWindowStore();
  const [startOpen, setStartOpen] = useState(false);

  const handleTaskbarBtn = (win) => {
    if (win.minimized) {
      restoreWindow(win.id);
    } else if (activeWindowId === win.id) {
      minimizeWindow(win.id);
    } else {
      bringToFront(win.id);
    }
  };

  return (
    <>
      <AnimatePresence>
        {startOpen && (
          <StartMenu onLaunch={onLaunch} onClose={() => setStartOpen(false)} />
        )}
      </AnimatePresence>

      <div
        className="absolute bottom-0 left-0 right-0 flex items-center px-2 gap-1"
        style={{
          height: 48,
          background: "rgba(15,15,25,0.96)",
          backdropFilter: "blur(30px)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          zIndex: 500,
        }}
        onClick={() => setStartOpen(false)}
      >
        {/* Start Button */}
        <button
          onClick={(e) => { e.stopPropagation(); setStartOpen((v) => !v); }}
          className="flex items-center justify-center rounded transition-colors duration-150"
          style={{
            width: 40,
            height: 40,
            background: startOpen ? "rgba(255,255,255,0.15)" : "transparent",
            border: "none",
            fontSize: 22,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = startOpen ? "rgba(255,255,255,0.15)" : "transparent")}
        >
          ⊞
        </button>

        <div style={{ width: 1, height: 28, background: "rgba(255,255,255,0.08)", margin: "0 4px" }} />

        {/* Taskbar Buttons */}
        <div className="flex gap-1 flex-1 overflow-hidden">
          {Object.values(windows).map((win) => (
            <button
              key={win.id}
              onClick={() => handleTaskbarBtn(win)}
              className="flex items-center gap-2 px-3 rounded text-xs truncate transition-all duration-150"
              style={{
                height: 36,
                maxWidth: 160,
                background: !win.minimized && activeWindowId === win.id
                  ? "rgba(255,255,255,0.18)"
                  : "rgba(255,255,255,0.07)",
                border: "none",
                color: !win.minimized && activeWindowId === win.id
                  ? "rgba(255,255,255,0.95)"
                  : "rgba(255,255,255,0.6)",
                cursor: "pointer",
                borderBottom: !win.minimized && activeWindowId === win.id
                  ? "2px solid #0078d4"
                  : "2px solid transparent",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  !win.minimized && activeWindowId === win.id
                    ? "rgba(255,255,255,0.18)"
                    : "rgba(255,255,255,0.07)")
              }
            >
              <span>{win.icon}</span>
              <span className="truncate">{win.title}</span>
            </button>
          ))}
        </div>

        {/* System Tray */}
        <div className="flex items-center gap-3 px-3">
          <span style={{ fontSize: 14, opacity: 0.6, cursor: "pointer" }}>🔊</span>
          <span style={{ fontSize: 14, opacity: 0.6, cursor: "pointer" }}>📶</span>
          <WinClock />
        </div>
      </div>
    </>
  );
};

export default Taskbar;