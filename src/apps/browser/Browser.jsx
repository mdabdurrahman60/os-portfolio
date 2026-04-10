import { useState } from "react";
import useOSStore from "../../store/useOSStore";
import EdgeToolbar from "./EdgeToolbar";
import SafariToolbar from "./SafariToolbar";
import projects from "../../data/projects";
import useWindowStore from "../../store/useWindowStore";
import { generateWindowId } from "../../utils/windowHelpers";
import { WINDOW_DEFAULTS } from "../../utils/constants";

const Browser = ({ url, os }) => {
  const [currentUrl, setCurrentUrl] = useState(url || "home");
  const isWin = os === "windows";

  const displayUrl =
    currentUrl === "home"
      ? "alexchen.dev"
      : currentUrl.startsWith("http")
      ? currentUrl
      : `github.com/alexchen/${currentUrl}`;

  const Toolbar = isWin ? EdgeToolbar : SafariToolbar;

  return (
    <div
      className="flex flex-col flex-1 overflow-hidden"
      style={{ background: isWin ? "#1e1e2e" : "#2a2a2a" }}
    >
      <Toolbar url={displayUrl} onNavigate={setCurrentUrl} os={os} />
      <BrowserContent url={currentUrl} os={os} />
    </div>
  );
};

const BrowserContent = ({ url, os }) => {
  const { openWindow } = useWindowStore();

  const openProject = (p) => {
    const id = generateWindowId("project", p);
    openWindow({ id, type: "project", title: p.name, icon: p.icon, data: p, ...WINDOW_DEFAULTS.project });
  };

  return (
    <div className="flex-1 overflow-y-auto" style={{ background: os === "windows" ? "#1a1a2e" : "#1e1e1e" }}>
      <div className="p-8 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div style={{ fontSize: 64, marginBottom: 12 }}>👨‍💻</div>
          <h1 className="text-2xl font-bold text-white mb-1">Alex Chen</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
            Full Stack Developer · Open Source Contributor
          </p>
          <div className="flex justify-center gap-4 mt-4">
            {["⭐ 10.2k", "🍴 340", "👥 2.1k"].map((s) => (
              <div
                key={s}
                className="px-4 py-2 rounded-lg text-sm"
                style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
        <h2
          className="text-sm font-semibold mb-4"
          style={{ color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.1em" }}
        >
          Pinned Repositories
        </h2>
        <div className="flex flex-col gap-3">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => openProject(p)}
              className="text-left p-4 rounded-xl transition-all duration-150"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
            >
              <div className="flex items-center gap-3 mb-2">
                <span style={{ fontSize: 20 }}>{p.icon}</span>
                <span style={{ color: "#60a5fa", fontWeight: 600, fontSize: 14 }}>{p.id}</span>
                <span
                  className="ml-auto px-2 py-0.5 rounded-full text-xs"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
                >
                  Public
                </span>
              </div>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{p.desc}</p>
              <div className="flex gap-2 mt-3 flex-wrap">
                {p.tags.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full text-xs"
                    style={{ background: "rgba(96,165,250,0.1)", color: "#93c5fd", border: "1px solid rgba(96,165,250,0.2)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browser;