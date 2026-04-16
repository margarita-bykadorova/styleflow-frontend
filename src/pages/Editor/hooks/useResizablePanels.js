import useLocalStorage from "../../../hooks/useLocalStorage";
import { PANEL } from "../editorConstants";

function normalizeWidth(value) {
  const width = Number(value) || PANEL.DEFAULT_WIDTH;
  return Math.min(PANEL.MAX_WIDTH, Math.max(PANEL.MIN_WIDTH, width));
}

export default function useResizablePanels() {
  const [leftWidthRaw, setLeftWidth] = useLocalStorage(
    "editorLeftPanelWidth",
    PANEL.DEFAULT_WIDTH
  );

  const [rightWidthRaw, setRightWidth] = useLocalStorage(
    "editorRightPanelWidth",
    PANEL.DEFAULT_WIDTH
  );

  const leftWidth = normalizeWidth(leftWidthRaw);
  const rightWidth = normalizeWidth(rightWidthRaw);

  const startResize = (event, side) => {
    event.preventDefault();

    const startX = event.clientX;
    const startWidth = side === "left" ? leftWidth : rightWidth;

    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;

      if (side === "left") {
        const nextWidth = startWidth + deltaX;
        setLeftWidth(normalizeWidth(nextWidth));
      }

      if (side === "right") {
        const nextWidth = startWidth - deltaX;
        setRightWidth(normalizeWidth(nextWidth));
      }
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return {
    leftWidth,
    rightWidth,
    startResize,
  };
}
