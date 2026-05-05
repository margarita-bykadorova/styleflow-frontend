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
  DragOverlay
} from "@dnd-kit/core"

export default function StructurePanel() {
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const [activeNode, setActiveNode] = React.useState(null)
  const [overId, setOverId] = React.useState(null)
  const [dropPosition, setDropPosition] = React.useState("before")
  const {
    nodes,
    selected,
    handleSelect,
    handleAddNode,
    handleReorderNode,
    findNodeById
  } = React.useContext(EditorContext)

  const isPageSelected = selected?.type === "page"

  const nodeEl = nodes.map(node => (
    <StructureNode
      key={node.id}
      node={node}
      depth={1}
      overId={overId}
      dropPosition={dropPosition}
    />
  ))

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    })
  )

  function handleDragStart(event) {
    const node = findNodeById(nodes, event.active.id)
    setActiveNode(node)
  }

  function handleDragOver(event) {
    const { over, activatorEvent, delta } = event

    setOverId(over?.id ?? null)

    if (!over) return
    if (!("clientY" in activatorEvent)) return

    const rect = over.rect
    const pointerY = activatorEvent.clientY + delta.y

    if (!rect) return

    const middle = rect.top + rect.height / 2
    setDropPosition(pointerY > middle ? "after" : "before")
  }

  function handleDragEnd(event) {
    const { active, over } = event

    setActiveNode(null)
    setOverId(null)
    setDropPosition("before")

    if (!over) return
    if (active.id === over.id) return

    handleReorderNode(active.id, over.id, dropPosition)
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
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={() => {
            setActiveNode(null)
            setOverId(null)
            setDropPosition("before")
          }}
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

          <DragOverlay>
            {activeNode ? (
              <div className="structure-drag-overlay">
                {activeNode.className || activeNode.tag}
                <span className="structure-tag">({activeNode.tag})</span>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      <div className="structure-actions">
        <div className="structure-actions-row">
          <StructureTagPicker
            label="+ section"
            tags={CREATABLE_SECTION_TAGS}
            onSelect={(tag) => handleAddNode(null, "section", tag)}
          />

          <StructureTagPicker
            label="+ element"
            tags={CREATABLE_ELEMENT_TAGS}
            onSelect={(tag) => handleAddNode(null, "element", tag)}
          />
        </div>

        <button className="structure-btn structure-btn-import" type="button" onClick={openModal}>
          Import HTML
        </button>

        <ImportHtmlModal isOpen={modalIsOpen} onClose={closeModal} />
      </div>
    </section>
  )
}
