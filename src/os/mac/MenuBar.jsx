import { MacClock } from "../../components/shared/Clock";
import useOSStore from "../../store/useOSStore";

const MenuBar = ({ onLaunch }) => {
  const { reset } = useOSStore();

  return (
    <div
      className="absolute top-0 left-0 right-0 flex items-center px-4"
      style={{
        height: 28,
        background: "rgba(20,20,20,0.88)",
        backdropFilter: "blur(30px) saturate(180%)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        zIndex: 500,
      }}
    >
      <span
        className="text-base cursor-pointer mr-4"
        style={{ opacity: 0.9 }}
        onClick={reset}
        title="Switch OS"
      >
        🍎
      </span>

      {["Finder", "File", "Edit", "View", "Go", "Window", "Help"].map((item) => (
        <span
          key={item}
          className="text-xs px-2 py-0.5 rounded cursor-pointer transition-colors duration-150"
          style={{ color: "rgba(255,255,255,0.85)", fontWeight: item === "Finder" ? 600 : 400 }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          {item}
        </span>
      ))}

      <div className="ml-auto flex items-center gap-4">
        {["🔋 94%", "📶", "🔊"].map((s) => (
          <span key={s} style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>
            {s}
          </span>
        ))}
        <MacClock />
      </div>
    </div>
  );
};

export default MenuBar;