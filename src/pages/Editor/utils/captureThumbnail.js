import { toPng } from "html-to-image";

export async function captureThumbnail(shadowCanvasRef) {
  const shadowRoot = shadowCanvasRef.current?.getShadowRoot();
  const canvasInner = shadowRoot?.querySelector(".canvas-inner");

  if (!canvasInner) return null;

  return await toPng(canvasInner, {
    cacheBust: true,
    pixelRatio: 1,
    skipFonts: true,
  });
}
