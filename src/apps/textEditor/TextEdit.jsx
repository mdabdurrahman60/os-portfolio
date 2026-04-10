import { SkillContent } from "./Notepad";

const TextEditApp = ({ skill }) => (
  <div className="flex flex-col flex-1 overflow-hidden" style={{ background: "#f5f5f5" }}>
    {/* Mac TextEdit toolbar */}
    <div
      className="flex items-center gap-4 px-4 py-1 flex-shrink-0"
      style={{
        background: "linear-gradient(180deg, #ececec 0%, #e0e0e0 100%)",
        borderBottom: "1px solid #ccc",
      }}
    >
      {["File", "Edit", "Format", "View", "Window"].map((m) => (
        <span key={m} className="text-xs cursor-pointer" style={{ color: "#333" }}>
          {m}
        </span>
      ))}
      <div className="ml-auto flex gap-2">
        {["B", "I", "U"].map((b) => (
          <button
            key={b}
            className="text-xs rounded px-2 py-0.5"
            style={{ background: "#d0d0d0", border: "1px solid #bbb", cursor: "pointer", fontWeight: b === "B" ? 700 : b === "I" ? "normal" : "normal", fontStyle: b === "I" ? "italic" : "normal", textDecoration: b === "U" ? "underline" : "none" }}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
    <div
      className="flex-1 overflow-y-auto p-6"
      style={{ fontFamily: "'SF Mono', Menlo, monospace", fontSize: 13, background: "#fafafa", color: "#333", lineHeight: 1.8 }}
    >
      <SkillContent skill={skill} dark={false} />
    </div>
    <div
      className="flex items-center px-4 text-xs"
      style={{ height: 22, background: "#e8e8e8", borderTop: "1px solid #ccc", color: "#888" }}
    >
      <span>Rich Text Document</span>
      <span className="ml-auto">UTF-8</span>
    </div>
  </div>
);

export default TextEditApp;