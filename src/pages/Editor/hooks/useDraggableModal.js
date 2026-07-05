import React from "react";
import useLocalStorage from "../../../hooks/useLocalStorage";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function useDraggableModal() {
  const modalRef = React.useRef(null);

  const [xRaw, setX] = useLocalStorage("aiModalX", 800);
  const [yRaw, setY] = useLocalStorage("aiModalY", 200);

  const x = Number(xRaw);
  const y = Number(yRaw);

  const startDrag = (event) => {
    event.preventDefault();

    const startX = event.clientX;
    const startY = event.clientY;

    const startModalX = x;
    const startModalY = y;

    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      const modal = modalRef.current;

      const maxX = window.innerWidth - modal.offsetWidth;
      const maxY = window.innerHeight - modal.offsetHeight;

      setX(clamp(startModalX + deltaX, 0, maxX));
      setY(clamp(startModalY + deltaY, 0, maxY));
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return {
    modalRef,
    x,
    y,
    startDrag,
  };
}
