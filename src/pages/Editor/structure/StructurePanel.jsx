import React from "react"
import { EditorContext } from "../EditorContext"
import StructureSection from "./StructureSection"
import StructureElement from "./StructureElement"
import { MousePointer } from "lucide-react";
import ImportHtmlModal from "../components/ImportHtmlModal"

export default function StructurePanel() {
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const { nodes, selected, handleSelect, handleAddNode } = React.useContext(EditorContext)
  const isPageSelected = selected?.type === "page"

  const nodeEl = nodes.map(node =>
    node.type === "section" ? (
      <StructureSection key={node.id} section={node} />
    ) : (
      <StructureElement key={node.id} element={node} />
    )
  )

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
            {nodeEl.length === 0 ? <p>Add your first node or import HTML</p> : nodeEl}
          </div>

          <div className="structure-actions">
            <button type="button" onClick={() => handleAddNode(null, "section", "section")}>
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
