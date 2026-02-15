import StructureSection from "./StructureSection"

export default function StructurePanel({ sections, selected, onSelect, onAddElement, onAddSection, onDeleteSection, onDeleteElement, onMoveSection, onMoveElement }) {

  const sectionEl = (sections ?? []).map(section => {
    return (
      <StructureSection
        key={section.id}
        section={section}
        selected={selected}
        onSelect={onSelect}
        onAddElement={onAddElement}
        onDeleteSection={onDeleteSection}
        onDeleteElement={onDeleteElement}
        onMoveSection={onMoveSection}
        onMoveElement={onMoveElement}
      />
    )
  })

  return (
    <section className="structure-panel">
      <h3 className="panel-title">Page structure</h3>
      {sectionEl.length === 0
        ? <p>Add your first section</p>
        : sectionEl
      }
      <div className="structure-actions">
        <button type="button" onClick={onAddSection}>Add Section</button>
      </div>
    </section>
  )
}