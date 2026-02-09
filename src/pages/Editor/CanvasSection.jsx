import CanvasElement from "./CanvasElement"

export default function CanvasSection({ section }) {
  const elementEl = (section.elements ?? []).map((element) => (
    <CanvasElement key={element.id} element={element} />
  ));

  return (
    <div className="canvas-section" style={section.styles}>
      <div className="canvas-elements">
        {elementEl}
      </div>
    </div>
  );
}