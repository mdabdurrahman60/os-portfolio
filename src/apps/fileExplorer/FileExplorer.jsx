import { useState } from "react";
import useWindowStore from "../../store/useWindowStore";
import { generateWindowId } from "../../utils/windowHelpers";
import { WINDOW_DEFAULTS } from "../../utils/constants";
import filesystem from "../../data/filesystem";
import FileGrid from "./FileGrid";
import Sidebar from "./Sidebar";

const FileExplorer = ({ folder: initialFolder, os }) => {
  const [currentFolder, setCurrentFolder] = useState(initialFolder || "Projects");
  const { openWindow } = useWindowStore();
  const isWin = os === "windows";

  const openItem = (item) => {
    const type = item.type;
    const id = generateWindowId(type, item);
    const defaults = WINDOW_DEFAULTS[type] || {};
    const title =
      type === "project"
        ? item.name
        : type === "skill"
        ? `${item.name} — ${isWin ? "Notepad" : "TextEdit"}`
        : item.name;
    const icon = item.icon || defaults.icon || "📄";
    openWindow({ id, type, title, icon, data: item, ...defaults });
  };

  const folderData = filesystem[currentFolder];
  const items = folderData?.items || [];

  return (
    <div
      className="flex flex-1 overflow-hidden"
      style={{ background: isWin ? "#1e1e2e" : "#2a2a2a" }}
    >
      <Sidebar
        current={currentFolder}
        onChange={setCurrentFolder}
        os={os}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Path bar */}
        <div
          className="flex items-center gap-2 px-4 text-xs"
          style={{
            height: 32,
            background: isWin ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.15)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          <span>Home</span>
          <span>›</span>
          <span style={{ color: "rgba(255,255,255,0.85)" }}>{currentFolder}</span>
          <span style={{ marginLeft: "auto" }}>{items.length} items</span>
        </div>
        <FileGrid items={items} onOpen={openItem} os={os} />
      </div>
    </div>
  );
};

export default FileExplorer;