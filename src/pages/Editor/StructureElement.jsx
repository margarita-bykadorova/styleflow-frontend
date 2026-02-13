export default function StructureElement({ element, selected, onSelectElement, onDeleteElement }) {
  const isSelected = selected?.type === "element" && selected?.id === element.id;

  return (
    <div
      className={`structure-element ${isSelected ? "is-selected" : ""}`}
    >
      <span className="element-name">{element.className}</span>
      <span className="element-type">({element.type})</span>
      {isSelected
        ? <div className="element-actions">
          <button type="button" className="action-icon">⬆️</button>
          <button type="button" className="action-icon">⬇️</button>
          <button type="button" className="action-icon" onClick={onDeleteElement}>🗑️</button>
        </div>
        : <button type="button" className="action-icon" onClick={onSelectElement}>🎯</button>
      }
    </div>
  );
}