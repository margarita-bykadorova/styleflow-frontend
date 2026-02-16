import React from "react"
import { EditorContext } from "./EditorContext"
import StructureElement from "./StructureElement"

export default function StructureSection({ section }) {
  const {
    selected,
    handleSelect,
    handleAddElement,
    handleMoveSection,
    handleDeleteSection
  } = React.useContext(EditorContext)

  const elementEl = section.elements.map((element) => (
    <StructureElement
      key={element.id}
      element={element}
      sectionId={section.id}
    />
  ));

  const isSelected = selected?.type === "section" && selected?.id === section.id;

  return (
    <div className={`structure-section-card ${isSelected ? "is-selected" : ""}`}>

      <div className="structure-section-title">
        <span>{section.className}</span>

        {!isSelected && (
          <button
            type="button"
            className="action-icon"
            onClick={() => handleSelect({ type: "section", id: section.id })}
          >
            ⬅️
          </button>
        )}
      </div>

      {isSelected && (
        <div className="section-actions">
          <button type="button" className="action-icon" onClick={() => handleMoveSection(section.id, "up")}>⬆️</button>
          <button type="button" className="action-icon" onClick={() => handleMoveSection(section.id, "down")}>⬇️</button>
          <button type="button" className="action-icon" onClick={() => handleDeleteSection(section.id)}>🗑️</button>
        </div>
      )}

      <div className="structure-elements">
        {elementEl}
      </div>

      <div className="structure-actions">
        <button type="button" onClick={() => handleAddElement(section.id)}>
          Add Element
        </button>
      </div>
    </div>
  );
}