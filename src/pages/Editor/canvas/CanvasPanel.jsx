import React from "react"
import { EditorContext } from "../EditorContext"
import CanvasSection from "./CanvasSection"
import ShadowCanvas from "./ShadowCanvas"

export default function CanvasPanel() {
  const { page, sections } = React.useContext(EditorContext)
  const [showHighlight, setShowHighlight] = React.useState(true)

  const sectionEl = sections.map(section => {
    return (
      <CanvasSection
        key={section.id}
        section={section}
        showHighlight={showHighlight}
      />
    )
  })

  return (
    <section className="canvas">
      <div className="panel-title-row">
        <h3 className="panel-title">Page view</h3>

        <button
          type="button"
          className="canvas-toggle"
          onClick={() => setShowHighlight(v => !v)}
          title={showHighlight ? "Hide highlight" : "Show highlight"}
        >
          <span className="canvas-toggle-icon">{showHighlight ? "✅" : "🚫"}</span>
          <span className="canvas-toggle-text">Highlight</span>
        </button>
      </div>

      <div className="panel-body">
        <ShadowCanvas>
          <div
            className={`canvas-inner ${showHighlight ? "highlight-on" : ""}`}
            style={page?.data?.styles ?? {}}
          >
            {sectionEl}
          </div>
        </ShadowCanvas>
      </div>
    </section>
  );
}