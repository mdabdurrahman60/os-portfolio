import { useEffect, useRef } from "react";
import useWindowStore from "../store/useWindowStore";

const useDraggable = (id, titleBarRef, windowRef) => {
  const updatePosition = useWindowStore((s) => s.updatePosition);
  const bringToFront = useWindowStore((s) => s.bringToFront);
  const windows = useWindowStore((s) => s.windows);

  const dragging = useRef(false);
  const origin = useRef({ mx: 0, my: 0, wx: 0, wy: 0 });

  useEffect(() => {
    const titleBar = titleBarRef.current;
    const winEl = windowRef.current;
    if (!titleBar || !winEl) return;

    const onMouseDown = (e) => {
      if (e.target.closest("button")) return;
      if (windows[id]?.maximized) return;

      dragging.current = true;
      origin.current = {
        mx: e.clientX,
        my: e.clientY,
        wx: windows[id]?.x ?? 0,
        wy: windows[id]?.y ?? 0,
      };
      bringToFront(id);
      e.preventDefault();
    };

    const onMouseMove = (e) => {
      if (!dragging.current) return;
      const dx = e.clientX - origin.current.mx;
      const dy = e.clientY - origin.current.my;
      const newX = origin.current.wx + dx;
      const newY = Math.max(0, origin.current.wy + dy);
      updatePosition(id, newX, newY);
    };

    const onMouseUp = () => {
      dragging.current = false;
    };

    const onTouchStart = (e) => {
      if (e.target.closest("button")) return;
      if (windows[id]?.maximized) return;
      const touch = e.touches[0];
      dragging.current = true;
      origin.current = {
        mx: touch.clientX,
        my: touch.clientY,
        wx: windows[id]?.x ?? 0,
        wy: windows[id]?.y ?? 0,
      };
      bringToFront(id);
    };

    const onTouchMove = (e) => {
      if (!dragging.current) return;
      const touch = e.touches[0];
      const dx = touch.clientX - origin.current.mx;
      const dy = touch.clientY - origin.current.my;
      const newX = origin.current.wx + dx;
      const newY = Math.max(0, origin.current.wy + dy);
      updatePosition(id, newX, newY);
    };

    const onTouchEnd = () => {
      dragging.current = false;
    };

    titleBar.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    titleBar.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      titleBar.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      titleBar.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [id, windows, updatePosition, bringToFront]);
};

export default useDraggable;