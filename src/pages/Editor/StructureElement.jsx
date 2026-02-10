export default function StructureElement({ element, selected, onSelectElement }) {
  const isSelected = selected?.type === "element" && selected?.id === element.id;

  return (
    <div
      className={`structure-element ${isSelected ? "is-selected" : ""}`}
      onClick={onSelectElement}
    >
      <span className="element-name">{element.className}</span>
      <span className="element-type">({element.type})</span>
    </div>
  );
}