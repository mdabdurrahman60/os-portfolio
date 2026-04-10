import { useEffect } from "react";
import useAppStore from "../store/useAppStore";

const useContextMenu = (ref, items) => {
  const { showContextMenu, hideContextMenu } = useAppStore();

  useEffect(() => {
    const el = ref?.current ?? document;

    const handler = (e) => {
      e.preventDefault();
      showContextMenu(e.clientX, e.clientY, items);
    };

    el.addEventListener("contextmenu", handler);
    return () => el.removeEventListener("contextmenu", handler);
  }, [ref, items, showContextMenu, hideContextMenu]);
};

export default useContextMenu;