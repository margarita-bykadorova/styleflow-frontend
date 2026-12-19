import React from "react";
import useLocalStorage from "../../../hooks/useLocalStorage";
import { FLOATING_MODAL } from "../editorConstants";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function useFloatingModal() {
  const modalRef = React.useRef(null);
  const [viewport, setViewport] = React.useState(() => ({ w: window.innerWidth, h: window.innerHeight }));

  React.useEffect(() => {
    const handleResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [xRaw, setX] = useLocalStorage("aiModalX", FLOATING_MODAL.DEFAULT_X);
  const [yRaw, setY] = useLocalStorage("aiModalY", FLOATING_MODAL.DEFAULT_Y);
  const [widthRaw, setWidth] = useLocalStorage("aiModalWidth", FLOATING_MODAL.DEFAULT_WIDTH);
  const [heightRaw, setHeight] = useLocalStorage("aiModalHeight", FLOATING_MODAL.DEFAULT_HEIGHT);

  // Saved values stay as the user left them; what's shown is clamped to the current window
  // so the panel can't end up off-screen after a resize
  const width = Math.min(Number(widthRaw), viewport.w);
  const height = Math.min(Number(heightRaw), viewport.h);
  const x = clamp(Number(xRaw), 0, Math.max(0, viewport.w - width));
  const y = clamp(Number(yRaw), 0, Math.max(0, viewport.h - height));

  const startDrag = (event) => {
    event.preventDefault();

    const startX = event.clientX;
    const startY = event.clientY;
    const startModalX = x;
    const startModalY = y;

    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      const maxX = window.innerWidth - width;
      const maxY = window.innerHeight - height;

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

  const startResize = (event, direction) => {
    event.preventDefault();
    event.stopPropagation();

    const startMouseX = event.clientX;
    const startMouseY = event.clientY;

    const startX = x;
    const startY = y;
    const startWidth = width;
    const startHeight = height;

    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startMouseX;
      const deltaY = moveEvent.clientY - startMouseY;

      if (direction.includes("right")) {
        const nextWidth = clamp(startWidth + deltaX, FLOATING_MODAL.MIN_WIDTH, window.innerWidth - startX);
        setWidth(nextWidth);
      }

      if (direction.includes("bottom")) {
        const nextHeight = clamp(startHeight + deltaY, FLOATING_MODAL.MIN_HEIGHT, window.innerHeight - startY);
        setHeight(nextHeight);
      }

      if (direction.includes("left")) {
        const maxDeltaX = startWidth - FLOATING_MODAL.MIN_WIDTH;
        const limitedDeltaX = clamp(deltaX, -startX, maxDeltaX);

        setX(startX + limitedDeltaX);
        setWidth(startWidth - limitedDeltaX);
      }

      if (direction.includes("top")) {
        const maxDeltaY = startHeight - FLOATING_MODAL.MIN_HEIGHT;
        const limitedDeltaY = clamp(deltaY, -startY, maxDeltaY);

        setY(startY + limitedDeltaY);
        setHeight(startHeight - limitedDeltaY);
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
    modalRef,
    x,
    y,
    width,
    height,
    startDrag,
    startResize,
  };
}
