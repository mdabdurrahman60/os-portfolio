const folders = [
  { label: "Projects", icon: "📁" },
  { label: "Skills", icon: "⚡" },
  { label: "About", icon: "👤" },
  { label: "Contact", icon: "📬" },
];

const Sidebar = ({ current, onChange, os }) => {
  const isWin = os === "windows";

  return (
    <div
      className="flex flex-col py-2"
      style={{
        width: 180,
        background: isWin ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.2)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        flexShrink: 0,
      }}
    >
      <p
        style={{
          fontSize: 10,
          color: "rgba(255,255,255,0.35)",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          padding: "4px 12px 8px",
        }}
      >
        Favourites
      </p>
      {folders.map((f) => (
        <button
          key={f.label}
          onClick={() => onChange(f.label)}
          className="flex items-center gap-3 px-3 py-2 text-xs transition-colors duration-150"
          style={{
            background: current === f.label
              ? isWin ? "rgba(0,120,212,0.3)" : "rgba(0,122,255,0.25)"
              : "transparent",
            border: "none",
            color: current === f.label ? "#fff" : "rgba(255,255,255,0.65)",
            cursor: "pointer",
            textAlign: "left",
            borderRadius: "0 6px 6px 0",
            marginRight: 8,
          }}
          onMouseEnter={(e) => {
            if (current !== f.label)
              e.currentTarget.style.background = "rgba(255,255,255,0.07)";
          }}
          onMouseLeave={(e) => {
            if (current !== f.label)
              e.currentTarget.style.background = "transparent";
          }}
        >
          <span>{f.icon}</span>
          <span>{f.label}</span>
        </button>
      ))}
    </div>
  );
};

export default Sidebar;