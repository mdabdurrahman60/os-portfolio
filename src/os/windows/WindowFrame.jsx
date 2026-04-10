import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useDraggable from "../../hooks/useDraggable";
import useWindowStore from "../../store/useWindowStore";
import AppRenderer from "../../apps/AppRenderer";

const WindowFrame = ({ win, onLaunch }) => {
  const titleBarRef = useRef(null);
  const windowRef = useRef(null);

  const { closeWindow, minimizeWindow, maximizeWindow, bringToFront } =
    useWindowStore();
  const activeWindowId = useWindowStore((s) => s.activeWindowId);

  useDraggable(win.id, titleBarRef, windowRef);

  const isActive = activeWindowId === win.id;

  const handleMaximize = () => {
    const bounds = {
      offsetY: 0,
      width: window.innerWidth,
      height: window.innerHeight - 48,
    };
    maximizeWindow(win.id, bounds);
  };

  return (
    <AnimatePresence>
      {!win.minimized && (
        <motion.div
          ref={windowRef}
          key={win.id}
          initial={{ opacity: 0, scale: 0.88, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.88, y: 20 }}
          transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          onMouseDown={() => bringToFront(win.id)}
          style={{
            position: "absolute",
            left: win.x,
            top: win.y,
            width: win.width,
            height: win.height,
            zIndex: win.zIndex,
            borderRadius: 8,
            boxShadow: isActive
              ? "0 25px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.1)"
              : "0 10px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)",
            background: "#1e1e2e",
            border: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            transition: "box-shadow 0.2s",
          }}
        >
          {/* Title Bar */}
          <div
            ref={titleBarRef}
            className="flex items-center flex-shrink-0 select-none"
            style={{
              height: 32,
              background: isActive ? "#2d2d42" : "#252538",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              padding: "0 0 0 12px",
              cursor: "move",
            }}
          >
            <span style={{ fontSize: 14, marginRight: 8 }}>{win.icon}</span>
            <span
              style={{
                fontSize: 12,
                flex: 1,
                color: "rgba(255,255,255,0.75)",
                fontWeight: 400,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {win.title}
            </span>

            <div className="flex ml-auto">
              <WinControl label="─" onClick={() => minimizeWindow(win.id)} hoverBg="rgba(255,255,255,0.1)" />
              <WinControl label="□" onClick={handleMaximize} hoverBg="rgba(255,255,255,0.1)" />
              <WinControl label="✕" onClick={() => closeWindow(win.id)} hoverBg="#e81123" />
            </div>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <AppRenderer win={win} os="windows" onLaunch={onLaunch} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const WinControl = ({ label, onClick, hoverBg }) => (
  <button
    onClick={onClick}
    style={{
      width: 46,
      height: 32,
      background: "transparent",
      border: "none",
      color: "rgba(255,255,255,0.6)",
      cursor: "pointer",
      fontSize: 12,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = hoverBg;
      e.currentTarget.style.color = "#fff";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "transparent";
      e.currentTarget.style.color = "rgba(255,255,255,0.6)";
    }}
  >
    {label}
  </button>
);

export default WindowFrame;