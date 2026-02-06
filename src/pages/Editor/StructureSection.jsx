import StructureElement from "./StructureElement"

export default function StructureSection({ section }) {
  const elementEl = (section.elements ?? []).map((element) => (
    <StructureElement key={element.id} element={element} />
  ));

  return (
    <div className="structure-section-card">
      <div className="structure-section-title">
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
        <button>Add Element</button>
      </div>
    </div>
  );
}