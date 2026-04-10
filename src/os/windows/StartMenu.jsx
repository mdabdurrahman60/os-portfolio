import { motion } from "framer-motion";
import useOSStore from "../../store/useOSStore";

const pinned = [
  { label: "Projects", icon: "📁", type: "explorer", data: "Projects" },
  { label: "Skills", icon: "⚡", type: "explorer", data: "Skills" },
  { label: "About", icon: "👤", type: "about", data: null },
  { label: "Contact", icon: "📬", type: "contact", data: null },
  { label: "Browser", icon: "🌐", type: "browser", data: "home" },
  { label: "Switch OS", icon: "🔄", type: "switch", data: null },
];

const StartMenu = ({ onLaunch, onClose }) => {
  const { reset } = useOSStore();

  const handleClick = (item) => {
    if (item.type === "switch") { reset(); return; }
    onLaunch({ type: item.type, data: item.data });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.18 }}
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "absolute",
        bottom: 52,
        left: 0,
        width: 320,
        background: "rgba(15,15,28,0.98)",
        backdropFilter: "blur(30px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "0 12px 0 0",
        padding: 16,
        zIndex: 600,
        boxShadow: "0 -8px 40px rgba(0,0,0,0.5)",
      }}
    >
      <input
        className="w-full text-sm outline-none"
        placeholder="🔍  Search apps and files..."
        style={{
          padding: "8px 14px",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 20,
          color: "#fff",
          marginBottom: 16,
        }}
      />
      <p
        style={{
          fontSize: 11,
          color: "rgba(255,255,255,0.4)",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          marginBottom: 10,
        }}
      >
        Pinned
      </p>
      <div className="grid grid-cols-3 gap-2">
        {pinned.map((item) => (
          <button
            key={item.label}
            onClick={() => handleClick(item)}
            className="flex flex-col items-center gap-2 p-3 rounded-lg transition-colors duration-150"
            style={{ background: "transparent", border: "none", cursor: "pointer" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <span style={{ fontSize: 28 }}>{item.icon}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{item.label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default StartMenu;