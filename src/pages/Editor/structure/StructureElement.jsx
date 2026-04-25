import React from "react"
import { EditorContext } from "../EditorContext"
import { Trash2, ArrowUp, ArrowDown, MousePointer } from "lucide-react";

export default function StructureElement({ element }) {
  const { selected, handleMoveNode, handleDeleteNode, handleSelect } = React.useContext(EditorContext)
  const isSelected = selected?.type === "element" && selected?.id === element.id;

  return (
    <div
      className={`structure-element ${isSelected ? "is-selected" : ""}`}
    >
      <div className="structure-element-row">
        <span className="element-name">{element.className}</span>
        <span className="element-type">({element.tag})</span>

        {!isSelected && (
          <button
            type="button"
            title="Select element"
            className="action-icon"
            onClick={() => handleSelect({ type: "element", id: element.id })}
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
            onClick={() => handleMoveNode(element.id, "up")}
            className="action-icon"
          >
            <ArrowUp size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Move down"
            onClick={() => handleMoveNode(element.id, "down")}
            className="action-icon"
          >
            <ArrowDown size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Delete element"
            className="action-icon"
            onClick={() => handleDeleteNode(element.id)}
          >
            <Trash2 size={15} strokeWidth={2} />
          </button>
        </div>
      }
    </div>
  );
}
