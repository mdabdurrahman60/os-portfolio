const EdgeToolbar = ({ url, onNavigate }) => (
  <div
    className="flex items-center gap-2 px-3 py-2 flex-shrink-0"
    style={{
      background: "#252537",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    }}
  >
    {["←", "→", "↻"].map((btn) => (
      <button
        key={btn}
        className="flex items-center justify-center rounded-full transition-colors duration-150"
        style={{ width: 28, height: 28, background: "rgba(255,255,255,0.07)", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13 }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
      >
        {btn}
      </button>
    ))}
    <div
      className="flex-1 flex items-center gap-2 px-3 rounded-full text-xs"
      style={{
        height: 30,
        background: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "rgba(255,255,255,0.65)",
      }}
    >
      <span style={{ color: "#4ade80", fontSize: 11 }}>🔒</span>
      <span className="flex-1 truncate">{url}</span>
    </div>
    {["⭐", "🔖", "···"].map((btn) => (
      <button
        key={btn}
        className="flex items-center justify-center rounded-full transition-colors duration-150"
        style={{ width: 28, height: 28, background: "rgba(255,255,255,0.07)", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13 }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
      >
        {btn}
      </button>
    ))}
  </div>
);

export default EdgeToolbar;