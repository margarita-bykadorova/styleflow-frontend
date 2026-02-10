import CanvasSection from "./CanvasSection"

export default function CanvasPanel({ sections, selected, onSelect }) {

  const sectionEl = (sections ?? []).map(section => {
    return (
      <CanvasSection
        key={section.id}
        section={section}
        selected={selected}
        onSelect={onSelect}
      />
    )
  })

  return (
    <section className="canvas">
      <h3 className="panel-title">Page view</h3>
      <div>
        {sectionEl}
      </div>
    </section>
  )
}