import React from "react"
import { EditorContext } from "./EditorContext"
import StructureSection from "./StructureSection"

export default function StructurePanel() {
  const { sections, handleAddSection } = React.useContext(EditorContext)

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
        {sectionEl.length === 0 ? <p>Add your first section</p> : sectionEl}

        <div className="structure-actions">
          <button type="button" onClick={handleAddSection}>Add Section</button>
        </div>
      </div>
    </section>
  )
}