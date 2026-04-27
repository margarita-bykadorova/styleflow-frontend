import React from "react"

export default function StructureTagPicker({ label, tags, onSelect }) {
  const [isOpen, setIsOpen] = React.useState(false)

  function handleSelect(tag) {
    onSelect(tag)
    setIsOpen(false)
  }

  const tagEl = tags.map(tag => (
    <button
      key={tag}
      type="button"
      className="structure-menu-item"
      onClick={() => handleSelect(tag)}
    >
      {tag}
    </button>
  ))

  return (
    <div className="structure-actions--picker">
      <button
        className="structure-btn"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(prev => !prev)}
      >
        {label}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            className="structure-backdrop"
            aria-label="Close tag picker"
            onClick={() => setIsOpen(false)}
          />

          <div className="structure-menu">
            {tagEl}
          </div>
        </>
      )}
    </div>
  )
}
