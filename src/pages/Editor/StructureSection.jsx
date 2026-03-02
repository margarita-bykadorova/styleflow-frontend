import React from "react"
import { EditorContext } from "./EditorContext"
import StructureElement from "./StructureElement"
const ELEMENT_TAGS = ["h1", "h2", "h3", "h4", "p", "span", "a", "img", "button", "input"];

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
              {ELEMENT_TAGS.map(tag => (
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