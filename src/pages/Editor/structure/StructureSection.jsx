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
            onClick={() => handleMoveSection(section.id, "up")}
          >
            <ArrowUp size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Move down"
            className="action-icon"
            onClick={() => handleMoveSection(section.id, "down")}
          >
            <ArrowDown size={15} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            title="Delete section"
            className="action-icon"
            onClick={() => handleDeleteSection(section.id)}
          >
            <Trash2 size={15} strokeWidth={2} />
          </button>
        </div>
      )}

      <div className="structure-elements">
        {elementEl}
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
                    handleAddElement(section.id, tag)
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
