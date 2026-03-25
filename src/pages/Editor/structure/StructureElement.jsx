import React from "react"
import { EditorContext } from "../EditorContext"
import { Trash2, ArrowUp, ArrowDown, MousePointer } from "lucide-react";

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
          <button
            type="button"
            title="Select element"
            className="action-icon"
            onClick={() => handleSelect({ type: "element", id: element.id, sectionId })}
          >
            <MousePointer size={14} strokeWidth={2} />
          </button>
        )}
      </div>

      {isSelected &&
        <div className="element-actions">
          <button
            type="button"
            title="Move up"
            onClick={() => handleMoveElement(sectionId, element.id, "up")}
            className="action-icon"
          >
            <ArrowUp size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Move down"
            onClick={() => handleMoveElement(sectionId, element.id, "down")}
            className="action-icon"
          >
            <ArrowDown size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Delete element"
            className="action-icon"
            onClick={() => handleDeleteElement(sectionId, element.id)}
          >
            <Trash2 size={15} strokeWidth={2} />
          </button>
        </div>
      }
    </div>
  );
}
