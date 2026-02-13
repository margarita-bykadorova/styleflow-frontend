import StructureElement from "./StructureElement"

export default function StructureSection({ section, selected, onSelect, onAddElement, onDeleteSection, onDeleteElement }) {
  const elementEl = (section.elements ?? []).map((element) => (
    <StructureElement
      key={element.id}
      element={element}
      selected={selected}
      onSelectElement={() => onSelect({ type: "element", id: element.id, sectionId: section.id })}
      onDeleteElement={() => onDeleteElement(section.id, element.id)}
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
            <button type="button" className="action-icon">⬆️</button>
            <button type="button" className="action-icon">⬇️</button>
            <button type="button" className="action-icon" onClick={() => onDeleteSection(section.id)}>🗑️</button>
          </div>

          : <button type="button" className="action-icon" onClick={() => onSelect({ type: "section", id: section.id })}>🎯</button>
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