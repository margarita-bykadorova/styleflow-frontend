import React from "react"
import { EditorContext } from "../EditorContext"
import StructureNode from "./StructureNode"
import StructureTagPicker from "./StructureTagPicker"
import ImportHtmlModal from "../components/ImportHtmlModal"
import { CREATABLE_ELEMENT_TAGS, CREATABLE_SECTION_TAGS } from "../editorConstants"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core"

export default function StructurePanel() {
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const { nodes, selected, handleSelect, handleAddNode, handleReorderNode } = React.useContext(EditorContext)

  const isPageSelected = selected?.type === "page"

  const nodeEl = nodes.map(node => (
    <StructureNode key={node.id} node={node} depth={1} />
  ))

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    })
  )

  function handleDragEnd(event) {
    const { active, over } = event

    if (!over) return
    if (active.id === over.id) return

    handleReorderNode(active.id, over.id)
  }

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

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <div className="structure-tree">
            {nodes.length === 0 ? (
              <p>Add your first node or import HTML</p>
            ) : (
              <SortableContext
                items={nodes.map(node => node.id)}
                strategy={verticalListSortingStrategy}
              >
                {nodeEl}
              </SortableContext>
            )}
          </div>
        </DndContext>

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
