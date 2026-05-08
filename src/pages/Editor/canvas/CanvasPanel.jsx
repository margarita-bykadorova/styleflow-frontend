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
        <h3 className="panel-title">{page.name}</h3>

        <button
          type="button"
          className="canvas-toggle"
          onClick={() => setShowHighlight(v => !v)}
          title={showHighlight ? "Hide selected node highlight" : "Highlight selected node"}
        >
          <div className={`canvas-toggle-track${showHighlight ? " is-on" : ""}`}>
            <div className="canvas-toggle-thumb" />
          </div>
        </button>
      </div>

      <div className="panel-body canvas-viewport">
        <div className={`canvas-preview preview-${previewMode}${nodes.length === 0 ? " is-empty" : ""}`}>
          <ShadowCanvas ref={shadowCanvasRef}>
            <div
              className={`canvas-inner ${showHighlight ? "highlight-on" : ""}${nodes.length === 0 ? " is-empty" : ""}`}
              style={nodes.length === 0 ? { background: "transparent" } : (page?.data?.styles ?? {})}
            >
              {nodeEl}
            </div>
          </ShadowCanvas>
        </div>
      </div>

      <div className="viewport-controls">
        <button
          type="button"
          className={`viewport-btn${previewMode === "desktop" ? " active" : ""}`}
          onClick={() => setPreviewMode("desktop")}
          title="Desktop"
        >
          <span className="material-symbols-outlined">desktop_windows</span>
        </button>
        <button
          type="button"
          className={`viewport-btn${previewMode === "tablet" ? " active" : ""}`}
          onClick={() => setPreviewMode("tablet")}
          title="Tablet"
        >
          <span className="material-symbols-outlined">tablet_mac</span>
        </button>
        <button
          type="button"
          className={`viewport-btn${previewMode === "mobile" ? " active" : ""}`}
          onClick={() => setPreviewMode("mobile")}
          title="Mobile"
        >
          <span className="material-symbols-outlined">phone_iphone</span>
        </button>
      </div>
    </section>
  );
}
