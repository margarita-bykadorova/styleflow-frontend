import React from "react"
import { EditorContext } from "../EditorContext"
import StructureElement from "./StructureElement"
import { CREATABLE_ELEMENT_TAGS } from "../editorConstants"
import { Trash2, ArrowUp, ArrowDown, MousePointer } from "lucide-react";

export default function StructureSection({ section }) {
  const [showPicker, setShowPicker] = React.useState(false)

  const {
    selected,
    handleSelect,
    handleAddNode,
    handleMoveNode,
    handleDeleteNode
  } = React.useContext(EditorContext)

  const childEl = (section.children ?? []).map(node =>
    node.type === "section" ? (
      <StructureSection key={node.id} section={node} />
    ) : (
      <StructureElement key={node.id} element={node} />
    )
  )

  const isSelected = selected?.type === "section" && selected?.id === section.id;

  return (
    <div className={`structure-section-card ${isSelected ? "is-selected" : ""}`}>

      <div className="structure-section-title">
        <span>{section.className}</span>

        {!isSelected && (
          <button
            type="button"
            title="Select section"
            className="action-icon"
            onClick={() => handleSelect({ type: "section", id: section.id })}
          >
            <MousePointer size={14} strokeWidth={2} />
          </button>
        )}
      </div>

      {isSelected && (
        <div className="section-actions">
          <button
            type="button"
            title="Move up"
            className="action-icon"
            onClick={() => handleMoveNode(section.id, "up")}
          >
            <ArrowUp size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Move down"
            className="action-icon"
            onClick={() => handleMoveNode(section.id, "down")}
          >
            <ArrowDown size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Delete section"
            className="action-icon"
            onClick={() => handleDeleteNode(section.id)}
          >
            <Trash2 size={15} strokeWidth={2} />
          </button>
        </div>
      )}

      <div className="structure-elements">
        {childEl}
      </div>

      <div className="structure-actions structure-actions--picker">
        <button
          type="button"
          onClick={() => setShowPicker(prev => !prev)}
        >
          Add Element
        </button>

        {showPicker && (
          <>
            <button
              type="button"
              className="structure-backdrop"
              aria-label="Close element picker"
              onClick={() => setShowPicker(false)}
            />
            <div className="structure-menu">
              {CREATABLE_ELEMENT_TAGS.map(tag => (
                <button
                  key={tag}
                  type="button"
                  className="structure-menu-item"
                  onClick={() => {
                    handleAddNode(section.id, "element", tag)
                    setShowPicker(false)
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
