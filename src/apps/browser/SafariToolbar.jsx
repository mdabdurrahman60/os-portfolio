const SafariToolbar = ({ url, onNavigate }) => (
  <div
    className="flex items-center gap-3 px-4 py-2 flex-shrink-0"
    style={{
      background: "linear-gradient(180deg, #3a3a3a 0%, #2e2e2e 100%)",
      borderBottom: "1px solid rgba(0,0,0,0.4)",
    }}
  >
    <div className="flex gap-2">
      {["←", "→"].map((btn) => (
        <button
          key={btn}
          style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: 16 }}
        >
          {btn}
        </button>
      ))}
    </div>
    <div
      className="flex-1 flex items-center justify-center gap-2 px-3 rounded-lg text-xs mx-4"
      style={{
        height: 28,
        background: "rgba(0,0,0,0.3)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "rgba(255,255,255,0.65)",
      }}
    >
      <span style={{ color: "#4ade80", fontSize: 11 }}>🔒</span>
      <span className="truncate">{url}</span>
    </div>
    <div className="flex gap-2">
      {["⊕", "⊙"].map((btn) => (
        <button
          key={btn}
          style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: 16 }}
        >
          {btn}
        </button>
      ))}
    </div>
  </div>
);

export default SafariToolbar;