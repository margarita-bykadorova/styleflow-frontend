import StructureElement from "./StructureElement"

export default function StructureSection({ section, selected, onSelect, onAddElement, onDeleteSection, onDeleteElement, onMoveSection, onMoveElement }) {
  const elementEl = (section.elements ?? []).map((element) => (
    <StructureElement
      key={element.id}
      element={element}
      sectionId={section.id}
      selected={selected}
      onSelect={onSelect}
      onDeleteElement={onDeleteElement}
      onMoveElement={onMoveElement}
    />
  ));

  const isSelected = selected?.type === "section" && selected?.id === section.id;

  return (
    <div className={`structure-section-card ${isSelected ? "is-selected" : ""}`}>
      <div
        className="structure-section-title"
      >
        {section.className}
        {isSelected
          ? <div className="section-actions">
            <button type="button" className="action-icon" onClick={() => onMoveSection(section.id, "up")}>⬆️</button>
            <button type="button" className="action-icon" onClick={() => onMoveSection(section.id, "down")}>⬇️</button>
            <button type="button" className="action-icon" onClick={() => onDeleteSection(section.id)}>🗑️</button>
          </div>

          : <button type="button" className="action-icon" onClick={() => onSelect({ type: "section", id: section.id })}>⬅️</button>
        }
      </div>

      <div className="structure-elements">
        {elementEl}
      </div>

      <div className="structure-actions">
        <button type="button" onClick={() => onAddElement(section.id)}>
          Add Element
        </button>
      </div>
    </div>
  );
}