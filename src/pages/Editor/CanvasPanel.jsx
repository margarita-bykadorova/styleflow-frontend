import React from "react"
import { EditorContext } from "./EditorContext"
import CanvasSection from "./CanvasSection"

export default function CanvasPanel() {
  const { sections } = React.useContext(EditorContext)

  const sectionEl = sections.map(section => {
    return (
      <CanvasSection
        key={section.id}
        section={section}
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