import React from "react"
import { EditorContext } from "../EditorContext"

export default function StructureElement({ element, sectionId }) {
  const { selected, handleMoveElement, handleDeleteElement, handleSelect } = React.useContext(EditorContext)
  const isSelected = selected?.type === "element" && selected?.id === element.id;

  return (
    <div
      className={`structure-element ${isSelected ? "is-selected" : ""}`}
    >
      <div className="structure-element-row">
        <span className="element-name">{element.className}</span>
        <span className="element-type">({element.type})</span>

        {!isSelected && (
          <button type="button" className="action-icon" onClick={() => handleSelect({ type: "element", id: element.id, sectionId })}>⬅️</button>
        )}
      </div>

      {isSelected &&
        <div className="element-actions">
          <button type="button" onClick={() => handleMoveElement(sectionId, element.id, "up")} className="action-icon">⬆️</button>
          <button type="button" onClick={() => handleMoveElement(sectionId, element.id, "down")} className="action-icon">⬇️</button>
          <button type="button" className="action-icon" onClick={() => handleDeleteElement(sectionId, element.id)}>🗑️</button>
        </div>
      }
    </div>
  );
}