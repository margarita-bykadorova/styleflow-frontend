import React from "react"
import { EditorContext } from "../EditorContext"
import StructureSection from "./StructureSection"

export default function StructurePanel() {
  const { sections, selected, handleSelect, handleAddSection } = React.useContext(EditorContext)
  const isPageSelected = selected?.type === "page"

  const sectionEl = sections.map(section => {
    return (
      <StructureSection key={section.id} section={section} />
    )
  })

  return (
    <section className="structure-panel">
      <div className="panel-title-row">
        <h3 className="panel-title">Page structure</h3>
      </div>

      <div className="panel-body">
        <div className={`page-card ${isPageSelected ? "is-selected" : ""}`}>
          <div className="page-title">
            Page
            {!isPageSelected && (
              <button
                type="button"
                className="action-icon"
                onClick={() => handleSelect({ type: "page" })}
              >
                ⬅️
              </button>
            )}
          </div>

          <div className="page-sections">
            {sectionEl.length === 0 ? <p>Add your first section</p> : sectionEl}
          </div>

          <div className="structure-actions">
            <button type="button" onClick={handleAddSection}>
              Add Section
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}