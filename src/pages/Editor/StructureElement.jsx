export default function StructureElement({ element }) {
  return (
    <div className="structure-element">
      <span className="element-name">{element.className}</span>
      <span className="element-type">({element.type})</span>
    </div>
  );
}