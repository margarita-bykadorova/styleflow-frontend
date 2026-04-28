import React from "react"
import { EditorContext } from "../EditorContext"
import { ChevronDown, ChevronRight, Trash2 } from "lucide-react"

export default function StructureNode({ node, depth = 0 }) {
  const [isOpen, setIsOpen] = React.useState(true)
  const { selected, handleSelect, handleDeleteNode } = React.useContext(EditorContext)

  const isSelected = selected?.id === node.id
  const hasChildren = node.type === "section" && (node.children?.length > 0)

  const nodeEl = (node.children ?? []).map(child => (
    <StructureNode key={child.id} node={child} depth={depth + 1} />
  ))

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
    <div className="structure-node" style={{ "--depth": depth }}>
      <div
        className={`structure-row ${isSelected ? "is-selected" : ""}`}
        onClick={onSelect}
      >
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
          {nodeEl}
        </div>
      )}
    </div>
  )
}
