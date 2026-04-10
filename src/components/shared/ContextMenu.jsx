import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useAppStore from "../../store/useAppStore";
import useOSStore from "../../store/useOSStore";

const ContextMenu = () => {
  const { contextMenu, hideContextMenu } = useAppStore();
  const { selectedOS } = useOSStore();
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        hideContextMenu();
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("contextmenu", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("contextmenu", handler);
    };
  }, [hideContextMenu]);

  const isMac = selectedOS === "mac";

  return (
    <AnimatePresence>
      {contextMenu.visible && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.1 }}
          style={{
            position: "fixed",
            left: Math.min(contextMenu.x, window.innerWidth - 200),
            top: Math.min(contextMenu.y, window.innerHeight - contextMenu.items.length * 36 - 20),
            zIndex: 9999,
            minWidth: 180,
            background: isMac
              ? "rgba(50,50,50,0.97)"
              : "rgba(28,28,40,0.98)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: isMac ? 10 : 6,
            padding: "4px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
            backdropFilter: "blur(20px)",
          }}
        >
          {contextMenu.items.map((item, i) =>
            item.type === "separator" ? (
              <div
                key={i}
                style={{
                  height: 1,
                  background: "rgba(255,255,255,0.1)",
                  margin: "4px 0",
                }}
              />
            ) : (
              <button
                key={i}
                onClick={() => {
                  item.action?.();
                  hideContextMenu();
                }}
                className="flex items-center gap-3 w-full text-left transition-colors duration-100"
                style={{
                  padding: "7px 14px",
                  borderRadius: isMac ? 6 : 4,
                  background: "transparent",
                  border: "none",
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 13,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = isMac
                    ? "#007aff"
                    : "#0078d4";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(255,255,255,0.85)";
                }}
              >
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </button>
            )
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContextMenu;