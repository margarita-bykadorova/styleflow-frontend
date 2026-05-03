import React from "react"
import { EditorContext } from "../EditorContext"
import CanvasSection from "./CanvasSection"
import CanvasElement from "./CanvasElement"
import ShadowCanvas from "./ShadowCanvas"

export default function CanvasPanel({ shadowCanvasRef }) {
  const { page, nodes } = React.useContext(EditorContext)
  const [showHighlight, setShowHighlight] = React.useState(true)
  const [previewMode, setPreviewMode] = React.useState("desktop")

  const nodeEl = nodes.map(node =>
    node.type === "section" ? (
      <CanvasSection
        key={node.id}
        section={node}
        showHighlight={showHighlight}
      />
    ) : (
      <CanvasElement
        key={node.id}
        element={node}
        showHighlight={showHighlight}
      />
    )
  )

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
          <ShadowCanvas ref={shadowCanvasRef}>
            <div
              className={`canvas-inner ${showHighlight ? "highlight-on" : ""}`}
              style={page?.data?.styles ?? {}}
            >
              {nodeEl}
            </div>
          </ShadowCanvas>
        </div>
      </div>
    </section>
  );
}
