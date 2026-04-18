import React from "react"
import { EditorContext } from "../EditorContext"
import StructureSection from "./StructureSection"
import { MousePointer } from "lucide-react";
import ImportHtmlModal from "../components/ImportHtmlModal"

export default function StructurePanel() {
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const { sections, selected, handleSelect, handleAddSection } = React.useContext(EditorContext)
  const isPageSelected = selected?.type === "page"

  const sectionEl = sections.map(section => {
    return (
      <StructureSection key={section.id} section={section} />
    )
  })

  function closeModal() {
    setModalIsOpen(false)
  }

  function openModal() {
    setModalIsOpen(true)
  }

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
                title="Select"
                className="action-icon"
                onClick={() => handleSelect({ type: "page" })}
              >
                <MousePointer size={14} strokeWidth={2} />
              </button>
            )}
          </div>

          <div className="page-sections">
            {sectionEl.length === 0 ? <p>Add your first section or import HTML</p> : sectionEl}
          </div>

          <div className="structure-actions">
            <button type="button" onClick={handleAddSection}>
              Add Section
            </button>

            <button type="button" onClick={openModal}>
              Import HTML
            </button>

            <ImportHtmlModal isOpen={modalIsOpen} onClose={closeModal} />
          </div>
        </div>
      </div>
    </section>
  )
}
