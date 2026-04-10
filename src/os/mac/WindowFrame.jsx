import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useDraggable from "../../hooks/useDraggable";
import useWindowStore from "../../store/useWindowStore";
import AppRenderer from "../../apps/AppRenderer";

const MacWindowFrame = ({ win, onLaunch }) => {
  const titleBarRef = useRef(null);
  const windowRef = useRef(null);

  const { closeWindow, minimizeWindow, maximizeWindow, bringToFront } =
    useWindowStore();
  const activeWindowId = useWindowStore((s) => s.activeWindowId);

  useDraggable(win.id, titleBarRef, windowRef);

  const isActive = activeWindowId === win.id;

  const handleMaximize = () => {
    const bounds = {
      offsetY: 28,
      width: window.innerWidth,
      height: window.innerHeight - 28 - 80,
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
          transition={{ duration: 0.22, ease: [0.34, 1.56, 0.64, 1] }}
          onMouseDown={() => bringToFront(win.id)}
          style={{
            position: "absolute",
            left: win.x,
            top: win.y,
            width: win.width,
            height: win.height,
            zIndex: win.zIndex,
            borderRadius: 10,
            boxShadow: isActive
              ? "0 28px 70px rgba(0,0,0,0.75), 0 0 0 1px rgba(0,0,0,0.6)"
              : "0 12px 35px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.4)",
            background: "#2a2a2a",
            border: "1px solid rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            transition: "box-shadow 0.2s",
          }}
        >
          {/* Title Bar */}
          <div
            ref={titleBarRef}
            className="flex items-center flex-shrink-0 select-none relative"
            style={{
              height: 36,
              background: isActive
                ? "linear-gradient(180deg, #3d3d3d 0%, #313131 100%)"
                : "linear-gradient(180deg, #333 0%, #2a2a2a 100%)",
              borderBottom: "1px solid rgba(0,0,0,0.5)",
              padding: "0 12px",
              cursor: "move",
            }}
          >
            <div className="flex gap-2 z-10">
              <MacControl
                color="#ff5f57"
                hoverIcon="✕"
                onClick={() => closeWindow(win.id)}
              />
              <MacControl
                color="#ffbd2e"
                hoverIcon="─"
                onClick={() => minimizeWindow(win.id)}
              />
              <MacControl
                color="#28ca41"
                hoverIcon="⤢"
                onClick={handleMaximize}
              />
            </div>

            <span
              className="absolute left-0 right-0 text-center text-xs pointer-events-none"
              style={{
                color: isActive
                  ? "rgba(255,255,255,0.75)"
                  : "rgba(255,255,255,0.4)",
                fontWeight: 500,
              }}
            >
              {win.icon} {win.title}
            </span>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <AppRenderer win={win} os="mac" onLaunch={onLaunch} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const MacControl = ({ color, hoverIcon, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        width: 13,
        height: 13,
        borderRadius: "50%",
        background: color,
        border: "none",
        cursor: "pointer",
        fontSize: 8,
        fontWeight: 900,
        color: "transparent",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.filter = "brightness(0.85)";
        e.currentTarget.style.color = "rgba(0,0,0,0.6)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.filter = "brightness(1)";
        e.currentTarget.style.color = "transparent";
      }}
    >
      {hoverIcon}
    </button>
  );
};

export default MacWindowFrame;