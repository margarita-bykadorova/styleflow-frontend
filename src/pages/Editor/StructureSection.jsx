import StructureElement from "./StructureElement"

export default function StructureSection({ section, selected, onSelect, onAddElement }) {
  const elementEl = (section.elements ?? []).map((element) => (
    <StructureElement
      key={element.id}
      element={element}
      selected={selected}
      onSelectElement={() => onSelect({ type: "element", id: element.id, sectionId: section.id })}
    />
  ));

  const isSelected = selected?.type === "section" && selected?.id === section.id;

  return (
    <div className={`structure-section-card ${isSelected ? "is-selected" : ""}`}>
      <div
        className="structure-section-title"
        onClick={() => onSelect({ type: "section", id: section.id })}
      >
        {section.className}
      </div>

      <div className="structure-elements">
        {elementEl.length === 0 ? (
          <div className="structure-empty">Add your first element</div>
        ) : (
          elementEl
        )}
      </div>

      <div className="structure-actions">
        <button type="button" onClick={() => onAddElement(section.id)}>
          Add Element
        </button>
      </div>
    </div>
  );
}