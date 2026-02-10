import CanvasElement from "./CanvasElement"

export default function CanvasSection({ section, selected, onSelect }) {
  const elementEl = (section.elements ?? []).map((element) => (
    <CanvasElement
      key={element.id}
      element={element}
      selected={selected}
      onSelectElement={() => onSelect({ type: "element", id: element.id, sectionId: section.id })}
    />
  ));

  const isSelected = selected?.type === "section" && selected?.id === section.id;

  return (
    <div
      className={`canvas-section ${isSelected ? "is-selected" : ""}`}
      style={section.styles}
      onClick={() => onSelect?.({ type: "section", id: section.id })}
    >
      <div className="canvas-elements">
        {elementEl}
      </div>
    </div>
  );
}