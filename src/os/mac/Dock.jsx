import useWindowStore from "../../store/useWindowStore";
import Tooltip from "../../components/ui/Tooltip";

const dockItems = [
  { label: "Finder", icon: "📁", type: "explorer", data: "Projects" },
  { label: "Skills", icon: "⚡", type: "explorer", data: "Skills" },
  { label: "About Me", icon: "👤", type: "about", data: null },
  { label: "Contact", icon: "📬", type: "contact", data: null },
  { label: "Safari", icon: "🧭", type: "browser", data: "home" },
];

const Dock = ({ onLaunch }) => {
  const { windows } = useWindowStore();

  const isOpen = (type, data) =>
    Object.values(windows).some(
      (w) => w.type === type && (data === null || w.data === data)
    );

  return (
    <div
      className="absolute bottom-3 left-1/2 flex items-end gap-2 px-4 py-2"
      style={{
        transform: "translateX(-50%)",
        background: "rgba(255,255,255,0.12)",
        backdropFilter: "blur(40px) saturate(180%)",
        border: "1px solid rgba(255,255,255,0.18)",
        borderRadius: 20,
        boxShadow: "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
        zIndex: 500,
      }}
    >
      {dockItems.map((item, i) => {
        const open = isOpen(item.type, item.data);
        return (
          <Tooltip key={item.label} label={item.label} position="top">
            <div className="relative flex flex-col items-center gap-1">
              <button
                onClick={() => onLaunch({ type: item.type, data: item.data })}
                className="transition-all duration-200 hover:-translate-y-3 hover:scale-110"
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 40,
                  lineHeight: 1,
                  display: "block",
                  filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))",
                }}
              >
                {item.icon}
              </button>
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: open ? "rgba(255,255,255,0.7)" : "transparent",
                }}
              />
            </div>
          </Tooltip>
        );
      })}

      <div style={{ width: 1, height: 50, background: "rgba(255,255,255,0.2)", margin: "0 4px" }} />

      <Tooltip label="Switch OS" position="top">
        <div className="relative flex flex-col items-center gap-1">
          <button
            className="transition-all duration-200 hover:-translate-y-3 hover:scale-110"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: 40,
              lineHeight: 1,
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))",
            }}
          >
            🔄
          </button>
          <div style={{ width: 4, height: 4, borderRadius: "50%", background: "transparent" }} />
        </div>
      </Tooltip>
    </div>
  );
};

export default Dock;