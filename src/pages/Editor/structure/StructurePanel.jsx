import React from "react"
import { EditorContext } from "../EditorContext"
import StructureNode from "./StructureNode"
import StructureTagPicker from "./StructureTagPicker"
import ImportHtmlModal from "../components/ImportHtmlModal"
import { CREATABLE_ELEMENT_TAGS, CREATABLE_SECTION_TAGS } from "../editorConstants"

export default function StructurePanel() {
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const { nodes, selected, handleSelect, handleAddNode } = React.useContext(EditorContext)

  const isPageSelected = selected?.type === "page"

  const nodeEl = nodes.map(node => (
    <StructureNode key={node.id} node={node} depth={1} />
  ))

  function closeModal() {
    setModalIsOpen(false)
  }

  function openModal() {
    setModalIsOpen(true)
  }

  function handlePageSelect(e) {
    e.stopPropagation()
    handleSelect({ type: "page" })
  }

  return (
    <section className="structure-panel">
      <div className="panel-title-row">
        <h3 className="panel-title">Page structure</h3>
      </div>

      <div className="panel-body">
        <div
          className={`structure-row ${isPageSelected ? "is-selected" : ""}`}
          style={{ "--depth": 0 }}
          onClick={handlePageSelect}
        >
          Page
        </div>

        <div className="structure-tree">
          {nodeEl.length === 0 ? <p>Add your first node or import HTML</p> : nodeEl}
        </div>

        <div className="structure-actions">
          <StructureTagPicker
            label="Add Section"
            tags={CREATABLE_SECTION_TAGS}
            onSelect={(tag) => handleAddNode(null, "section", tag)}
          />

          <StructureTagPicker
            label="Add Element"
            tags={CREATABLE_ELEMENT_TAGS}
            onSelect={(tag) => handleAddNode(null, "element", tag)}
          />

          <button className="structure-btn" type="button" onClick={openModal}>
            Import HTML
          </button>

          <ImportHtmlModal isOpen={modalIsOpen} onClose={closeModal} />
        </div>
      </div>
    </section>
  )
}
