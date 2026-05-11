import { toBlob } from "html-to-image";

export async function captureThumbnail(shadowCanvasRef) {
  const shadowRoot = shadowCanvasRef.current?.getShadowRoot();
  const canvasInner = shadowRoot?.querySelector(".canvas-inner");

  if (!canvasInner) return null;

  const brokenImages = new Set(
    Array.from(canvasInner.querySelectorAll("img"))
      .filter((img) => !img.complete || img.naturalWidth === 0)
  );

  return await toBlob(canvasInner, {
    cacheBust: true,
    pixelRatio: 1,
    skipFonts: true,
    filter: (node) => !brokenImages.has(node),
  });
}
