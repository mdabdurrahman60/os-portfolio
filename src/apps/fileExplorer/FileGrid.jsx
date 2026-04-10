const FileGrid = ({ items, onOpen, os }) => {
  if (!items || items.length === 0) {
    return (
      <div
        className="flex flex-1 items-center justify-center text-xs"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        This folder is empty
      </div>
    );
  }

  return (
    <div
      className="flex-1 overflow-y-auto p-4"
      style={{ background: os === "windows" ? "#1e1e2e" : "#2a2a2a" }}
    >
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))" }}
      >
        {items.map((item) => (
          <button
            key={item.id}
            onDoubleClick={() => onOpen(item)}
            onClick={() => {}}
            className="flex flex-col items-center gap-2 p-3 rounded-xl text-center transition-all duration-150 group"
            style={{
              background: "transparent",
              border: "1px solid transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            <span style={{ fontSize: 36 }}>{item.icon}</span>
            <span
              className="leading-tight"
              style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", wordBreak: "break-word" }}
            >
              {item.name}
            </span>
            {item.level && (
              <span
                style={{
                  fontSize: 9,
                  padding: "1px 6px",
                  borderRadius: 10,
                  background: "rgba(96,165,250,0.15)",
                  color: "#60a5fa",
                  border: "1px solid rgba(96,165,250,0.25)",
                }}
              >
                {item.level}
              </span>
            )}
          </button>
        ))}
      </div>
      <p
        className="text-center mt-4"
        style={{ fontSize: 10, color: "rgba(255,255,255,0.2)" }}
      >
        Double-click to open
      </p>
    </div>
  );
};

export default FileGrid;