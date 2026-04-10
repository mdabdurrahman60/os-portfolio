import useOSStore from "../../store/useOSStore";
import EdgeToolbar from "../browser/EdgeToolbar";
import SafariToolbar from "../browser/SafariToolbar";

const ProjectViewer = ({ project, os }) => {
  const isWin = os === "windows";
  const url = `github.com/alexchen/${project.id}`;
  const Toolbar = isWin ? EdgeToolbar : SafariToolbar;

  return (
    <div className="flex flex-col flex-1 overflow-hidden" style={{ background: isWin ? "#1a1a2e" : "#1e1e1e" }}>
      <Toolbar url={url} os={os} />
      <div className="flex-1 overflow-y-auto p-6" style={{ color: "#e2e8f0" }}>
        {/* Header */}
        <div
          className="flex items-start gap-4 mb-6 pb-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          <span style={{ fontSize: 48 }}>{project.icon}</span>
          <div className="flex-1">
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#e2e8f0", marginBottom: 6 }}>
              {project.name}
            </h1>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, marginBottom: 10 }}>
              {project.desc}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-0.5 rounded-full text-xs"
                  style={{ background: "rgba(96,165,250,0.12)", color: "#60a5fa", border: "1px solid rgba(96,165,250,0.25)" }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-1.5 rounded text-xs font-medium transition-colors duration-150"
                style={{ background: "#0078d4", color: "#fff", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#006cc1")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#0078d4")}
             >
                🚀 Live Demo
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-1.5 rounded text-xs font-medium transition-colors duration-150"
                style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
              >
                📂 Source Code
              </a>
            </div>
          </div>
        </div>

        {/* README */}
        <div>
          <div
            className="flex items-center gap-2 mb-4 pb-3"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
          >
            <span>📖</span>
            <span style={{ fontWeight: 600, fontSize: 15 }}>README.md</span>
          </div>
          {project.readme.map((block, i) => {
            if (block.type === "heading")
              return (
                <h2 key={i} style={{ fontSize: 18, fontWeight: 700, color: "#e2e8f0", marginBottom: 12 }}>
                  {block.content}
                </h2>
              );
            if (block.type === "subheading")
              return (
                <h3 key={i} style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.85)", margin: "16px 0 8px", paddingBottom: 4, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  {block.content}
                </h3>
              );
            if (block.type === "paragraph")
              return (
                <p key={i} style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: 12 }}>
                  {block.content}
                </p>
              );
            if (block.type === "list")
              return (
                <ul key={i} style={{ paddingLeft: 20, marginBottom: 12 }}>
                  {block.items.map((item, j) => (
                    <li key={j} style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.8 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              );
            return null;
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectViewer;