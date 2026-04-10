import { useRef } from "react";
import useWindowStore from "../../store/useWindowStore";
import useAppStore from "../../store/useAppStore";
import useOSStore from "../../store/useOSStore";
import { generateWindowId } from "../../utils/windowHelpers";
import { WINDOW_DEFAULTS } from "../../utils/constants";
import WindowFrame from "./WindowFrame";
import Taskbar from "./Taskbar";
import ContextMenu from "../../components/shared/ContextMenu";
import filesystem from "../../data/filesystem";


const folderIcon = <img src="/icons/widows_folder.png"></img>
const contactIcon = <img src="/icons/windows-contact.png"></img>
const desktopIcons = [
  { label: "Projects", icon: folderIcon , action: () => ({ type: "explorer", data: "Projects" }) },
  { label: "Skills", icon: "⚡", action: () => ({ type: "explorer", data: "Skills" }) },
  { label: "About Me", icon: "👤", action: () => ({ type: "about", data: null }) },
  { label: "Contact", icon: contactIcon, action: () => ({ type: "contact", data: null }) },
  { label: "Browser", icon: "🌐", action: () => ({ type: "browser", data: "home" }) },
];

const WindowsDesktop = () => {
  const { windows, openWindow } = useWindowStore();
  const { showContextMenu } = useAppStore();
  const { reset } = useOSStore();
  const desktopRef = useRef(null);

  const launch = ({ type, data }) => {
    const id = generateWindowId(type, data);
    const defaults = WINDOW_DEFAULTS[type] || WINDOW_DEFAULTS.explorer;
    const title =
      type === "explorer"
        ? `File Explorer — ${data}`
        : type === "project"
        ? data?.name
        : type === "skill"
        ? `${data?.name} — Notepad`
        : defaults.title;
    const icon =
      type === "project"
        ? data?.icon
        : type === "skill"
        ? data?.icon
        : defaults.icon;

    openWindow({ id, type, title, icon, data, ...defaults });
  };

  const handleDesktopContext = (e) => {
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY, [
      { icon: "📁", label: "Open Projects", action: () => launch({ type: "explorer", data: "Projects" }) },
      { icon: "⚡", label: "Open Skills", action: () => launch({ type: "explorer", data: "Skills" }) },
      { type: "separator" },
      { icon: "👤", label: "About Me", action: () => launch({ type: "about", data: null }) },
      { icon: contactIcon, label: "Contact", action: () => launch({ type: "contact", data: null }) },
      { type: "separator" },
      { icon: "🔄", label: "Switch OS", action: reset },
    ]);
  };

  return (
    <div
      ref={desktopRef}
      className="fixed inset-0 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0d1b4b 0%, #1a237e 30%, #283593 60%, #1565c0 100%)",
      }}
      onContextMenu={handleDesktopContext}
    >
      {/* Desktop Icons */}
      <div className="absolute top-5 left-5 flex flex-col gap-2">
        {desktopIcons.map((item) => (
          <DesktopIcon
            key={item.label}
            icon={item.icon}
            label={item.label}
            onDoubleClick={() => launch(item.action())}
          />
        ))}
      </div>

      {/* Open Windows */}
      {Object.values(windows).map((win) => (
        <WindowFrame key={win.id} win={win} onLaunch={launch} />
      ))}

      {/* Taskbar */}
      <Taskbar onLaunch={launch} />

      {/* Context Menu */}
      <ContextMenu />
    </div>
  );
};

const DesktopIcon = ({ icon, label, onDoubleClick }) => (
  <div
    onDoubleClick={onDoubleClick}
    className="flex flex-col items-center gap-1 p-2 rounded-lg cursor-pointer w-20 text-center select-none transition-colors duration-150 hover:bg-white/15"
  >
    <span className="text-4xl drop-shadow-lg">{icon}</span>
    <span
      className="text-xs font-medium leading-tight"
      style={{ color: "#fff", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
    >
      {label}
    </span>
  </div>
);

export default WindowsDesktop;