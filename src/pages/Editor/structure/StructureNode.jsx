import React from "react"
import { EditorContext } from "../EditorContext"
import { ChevronDown, ChevronRight, Trash2 } from "lucide-react"
import { useSortable, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

export default function StructureNode({ node, depth = 0, overId, dropPosition }) {
  const [isOpen, setIsOpen] = React.useState(true)
  const { selected, handleSelect, handleDeleteNode } = React.useContext(EditorContext)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.id })

  const isSelected = selected?.id === node.id
  const hasChildren = node.type === "section" && (node.children?.length > 0)
  const isOver = overId === node.id
  const isEmptySection = node.type === "section" && (node.children ?? []).length === 0

  const nodeEl = (node.children ?? []).map(child => (
    <StructureNode
      key={child.id}
      node={child}
      depth={depth + 1}
      overId={overId}
      dropPosition={dropPosition}
    />
  ))

  const rowClassName = [
    "structure-row",
    isSelected ? "is-selected" : "",
    isOver && isEmptySection ? "is-drop-inside" : "",
    isOver && !isEmptySection && dropPosition === "before" ? "is-drop-before" : "",
    isOver && !isEmptySection && dropPosition === "after" ? "is-drop-after" : "",
  ].filter(Boolean).join(" ")

  const style = {
    "--depth": depth,
    transform: CSS.Transform.toString(transform),
    transition,
  }

  function onSelect(e) {
    e.stopPropagation()
    handleSelect({ type: node.type, id: node.id })
  }

  function onToggle(e) {
    e.stopPropagation()
    setIsOpen(prev => !prev)
  }

  function onDelete(e) {
    e.stopPropagation()
    handleDeleteNode(node.id)
  }

  return (
    <div
      ref={setNodeRef}
      className={`structure-node ${isDragging ? "is-dragging" : ""}`}
      style={style}
      {...attributes}
    >
      <div className={rowClassName} onClick={onSelect} {...listeners} >
        {hasChildren ? (
          <button type="button" className="structure-chevron" onClick={onToggle}>
            {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
          </button>
        ) : (
          <span className="structure-chevron-placeholder" />
        )}

        <span className="structure-label">
          <span className="structure-label-name">
            {node.className || node.tag}
          </span>
          <span className="structure-tag">({node.tag})</span>
        </span>

        <button
          className="action-icon structure-delete"
          title="Delete"
          onClick={onDelete}
        >
          <Trash2 size={14} />
        </button>
      </div>

      {hasChildren && isOpen && (
        <div className="structure-children">
          <SortableContext
            items={(node.children ?? []).map(child => child.id)}
            strategy={verticalListSortingStrategy}
          >
            {nodeEl}
          </SortableContext>
        </div>
      )}
    </div>
  )
}
