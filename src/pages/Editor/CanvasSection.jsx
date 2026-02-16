import React from "react"
import { EditorContext } from "./EditorContext"
import CanvasElement from "./CanvasElement"

export default function CanvasSection({ section, showHighlight }) {
  const { selected, handleSelect } = React.useContext(EditorContext)

  const elementEl = section.elements.map((element) => (
    <CanvasElement
      key={element.id}
      element={element}
      sectionId={section.id}
      showHighlight={showHighlight}
    />
  ));

  const isSelected = selected?.type === "section" && selected?.id === section.id;

  return (
    <div
      className={`canvas-section ${isSelected ? "is-selected" : ""}`}
      style={section.styles}
      onClick={() => handleSelect({ type: "section", id: section.id })}
    >
      <div className="canvas-elements">
        {elementEl}
      </div>
    </div>
  );
}