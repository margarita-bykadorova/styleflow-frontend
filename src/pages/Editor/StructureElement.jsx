export default function StructureElement({ element, sectionId, selected, onSelect, onDeleteElement, onMoveElement }) {
  const isSelected = selected?.type === "element" && selected?.id === element.id;

  return (
    <div
      className={`structure-element ${isSelected ? "is-selected" : ""}`}
    >
      <span className="element-name">{element.className}</span>
      <span className="element-type">({element.type})</span>
      {isSelected
        ? <div className="element-actions">
          <button type="button" onClick={() => onMoveElement(sectionId, element.id, "up")} className="action-icon">⬆️</button>
          <button type="button" onClick={() => onMoveElement(sectionId, element.id, "down")} className="action-icon">⬇️</button>
          <button type="button" className="action-icon" onClick={() => onDeleteElement(sectionId, element.id)}>🗑️</button>
        </div>
        : <button type="button" className="action-icon" onClick={() => onSelect({ type: "element", id: element.id, sectionId: sectionId })}>⬅️</button>
      }
    </div>
  );
}