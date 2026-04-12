import React from "react"
import { EditorContext } from "../EditorContext"
import CanvasSection from "./CanvasSection"
import ShadowCanvas from "./ShadowCanvas"

export default function CanvasPanel() {
  const { page, sections } = React.useContext(EditorContext)
  const [showHighlight, setShowHighlight] = React.useState(true)
  const [previewMode, setPreviewMode] = React.useState("desktop")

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

        <div className="preview-control">
          <span>Viewport</span>
          <select
            className="preview-select"
            value={previewMode}
            onChange={(e) => setPreviewMode(e.target.value)}
          >
            <option value="desktop">Desktop</option>
            <option value="tablet">Tablet</option>
            <option value="mobile">Mobile</option>
          </select>
        </div>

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

      <div className="panel-body canvas-viewport">
        <div className={`canvas-preview preview-${previewMode}`}>
          <ShadowCanvas>
            <div
              className={`canvas-inner ${showHighlight ? "highlight-on" : ""}`}
              style={page?.data?.styles ?? {}}
            >
              {sectionEl}
            </div>
          </ShadowCanvas>
        </div>
      </div>
    </section>
  );
}
