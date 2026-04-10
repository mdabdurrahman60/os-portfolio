import useWindowStore from "../../store/useWindowStore";
import useAppStore from "../../store/useAppStore";
import useOSStore from "../../store/useOSStore";
import { generateWindowId } from "../../utils/windowHelpers";
import { WINDOW_DEFAULTS } from "../../utils/constants";
import MacWindowFrame from "./WindowFrame";
import MenuBar from "./MenuBar";
import Dock from "./Dock";
import ContextMenu from "../../components/shared/ContextMenu";


const folderIcon = <img src="/icons/mac-folder.png"></img>
const contactIcon = <img src="/icons/mac-contact.png"></img>
const desktopIcons = [
  { label: "Projects", icon: folderIcon, type: "explorer", data: "Projects" },
  { label: "Skills",   icon: "⚡", type: "explorer", data: "Skills"   },
  { label: "About Me", icon: "👤", type: "about",    data: null       },
  { label: "Contact",  icon: contactIcon, type: "contact",  data: null       },
];

const MacDesktop = () => {
  const { windows, openWindow } = useWindowStore();
  const { showContextMenu } = useAppStore();
  const { reset } = useOSStore();

  const launch = ({ type, data }) => {
    const id = generateWindowId(type, data);
    const defaults = WINDOW_DEFAULTS[type] || WINDOW_DEFAULTS.explorer;

    const title =
      type === "explorer"
        ? `Finder — ${data}`
        : type === "project"
        ? data?.name
        : type === "skill"
        ? `${data?.name} — TextEdit`
        : defaults.title;

    const icon =
      type === "browser"
        ? "🧭"
        : type === "project"
        ? data?.icon
        : type === "skill"
        ? data?.icon
        : defaults.icon;

    openWindow({ id, type, title, icon, data, ...defaults });
  };

  const handleDesktopContext = (e) => {
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY, [
      { icon: "📁", label: "Open Finder",  action: () => launch({ type: "explorer", data: "Projects" }) },
      { icon: "⚡", label: "Skills",       action: () => launch({ type: "explorer", data: "Skills"   }) },
      { type: "separator" },
      { icon: "👤", label: "About Me",     action: () => launch({ type: "about",    data: null       }) },
      { icon: contactIcon , label: "Contact",      action: () => launch({ type: "contact",  data: null       }) },
      { type: "separator" },
      { icon: "🔄", label: "Switch OS",    action: reset },
    ]);
  };

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #1a1a4e 100%)",
      }}
      onContextMenu={handleDesktopContext}
    >
      <MenuBar onLaunch={launch} />

      {/* Desktop icons — top-left, below menu bar */}
      <div
        className="absolute flex flex-col gap-2"
        style={{ top: 40, left: 20 }}
      >
        {desktopIcons.map((item) => (
          <button
            key={item.label}
            onDoubleClick={() => launch({ type: item.type, data: item.data })}
            className="flex flex-col items-center gap-1 p-2 rounded-lg w-20 text-center select-none transition-colors duration-150"
            style={{ background: "transparent", border: "none", cursor: "pointer" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.12)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <span style={{ fontSize: 36 }}>{item.icon}</span>
            <span
              style={{
                fontSize: 11,
                color: "#fff",
                textShadow: "0 1px 4px rgba(0,0,0,0.8)",
                lineHeight: 1.2,
              }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Open Windows */}
      {Object.values(windows).map((win) => (
        <MacWindowFrame key={win.id} win={win} onLaunch={launch} />
      ))}

      <Dock onLaunch={launch} />
      <ContextMenu />
    </div>
  );
};

export default MacDesktop;