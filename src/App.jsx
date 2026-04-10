import { AnimatePresence, motion } from "framer-motion";
import useOSStore from "./store/useOSStore";
import OSSelectionScreen from "./features/selection/OSSelectionScreen";
import BootScreen from "./features/boot/BootScreen";
import WindowsDesktop from "./os/windows/WindowsDesktop";
import MacDesktop from "./os/mac/MacDesktop";
import { useEffect } from "react";

const App = () => {
  useEffect(() => {
  // initial push
  window.history.pushState({ app: true }, "");

  const handleBack = () => {
    setPhase("selection");

    // prevent exit
    window.history.pushState({ app: true }, "");
  };

  window.addEventListener("popstate", handleBack);

  return () => {
    window.removeEventListener("popstate", handleBack);
  };
}, [])
  const { phase, selectedOS, setPhase, setSelectedOS } = useOSStore();

  const handleOSSelect = (os) => {
  if (os.toLowerCase().includes("mac")) {
    setSelectedOS("mac");
  } else {
    setSelectedOS("windows");
  }
  setPhase("boot");
};

  const handleBootComplete = () => {
    setPhase("desktop");
  };

  return (
    <div className="w-full h-full overflow-hidden relative">
      <AnimatePresence mode="wait">
        {phase === "selection" && (
          <motion.div
            key="selection"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <OSSelectionScreen onSelect={handleOSSelect} />
          </motion.div>
        )}

        {phase === "boot" && (
          <motion.div
            key="boot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <BootScreen os={selectedOS} onComplete={handleBootComplete} />
          </motion.div>
        )}

        {phase === "desktop" && selectedOS === "windows" && (
          <motion.div
            key="windows-desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <WindowsDesktop />
          </motion.div>
        )}

        {phase === "desktop" && selectedOS === "mac" && (
          <motion.div
            key="mac-desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <MacDesktop />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;