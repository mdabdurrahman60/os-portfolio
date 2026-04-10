export const getDesktopBounds = (os) => {
  if (os === "windows") {
    return { offsetY: 0, width: window.innerWidth, height: window.innerHeight - 48 };
  }
  if (os === "mac") {
    return { offsetY: 28, width: window.innerWidth, height: window.innerHeight - 28 - 80 };
  }
  return { offsetY: 0, width: window.innerWidth, height: window.innerHeight };
};

export const generateWindowId = (type, data) => {
  const suffix =
    typeof data === "string"
      ? data
      : data?.id ?? data?.name ?? type;
  return `${type}-${suffix}`;
};

export const clampPosition = (x, y, width, height, os) => {
  const bounds = getDesktopBounds(os);
  const clampedX = Math.max(0, Math.min(x, window.innerWidth - width));
  const clampedY = Math.max(bounds.offsetY, Math.min(y, bounds.offsetY + bounds.height - height));
  return { x: clampedX, y: clampedY };
};