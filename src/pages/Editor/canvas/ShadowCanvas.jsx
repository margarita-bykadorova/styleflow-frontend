import React from "react"
import { createPortal } from "react-dom"
import { EditorContext } from "../EditorContext"

const SHADOW_STYLES = `
  .canvas-inner {
    background: #ffffff;
    color: #000000;
    text-align: left;
    box-sizing: border-box;
    padding: 1rem;
  }
  .canvas-inner.is-empty {
    background: transparent;
  }
  .canvas-element {
    white-space: pre-wrap;
  }
  .canvas-inner.highlight-on .canvas-element:hover,
  .canvas-inner.highlight-on .canvas-section:hover {
    outline: 1px dashed rgba(0, 0, 0, 0.15);
    outline-offset: 2px;
  }
  .canvas-inner.highlight-on .canvas-element.is-selected,
  .canvas-inner.highlight-on .canvas-section.is-selected {
    outline: 2px solid rgba(0, 0, 0, 0.25);
    outline-offset: 2px;
  }
  .canvas-inner:not(.highlight-on) .is-selected {
    outline: none;
  }
  `
const ShadowCanvas = React.forwardRef(function ShadowCanvas({ children }, ref) {
  const hostRef = React.useRef(null)
  const [shadowRoot, setShadowRoot] = React.useState(null)
  const editorContext = React.useContext(EditorContext)

  React.useImperativeHandle(ref, () => ({
    getShadowRoot: () => hostRef.current?.shadowRoot ?? null,
  }))

  React.useEffect(() => {
    if (!hostRef.current || hostRef.current.shadowRoot) return
    const shadow = hostRef.current.attachShadow({ mode: "open" })
    setShadowRoot(shadow)
  }, [])

  return (
    <div ref={hostRef} style={{ height: "100%", width: "100%" }}>
      {shadowRoot &&
        createPortal(
          <EditorContext.Provider value={editorContext}>
            <style>{SHADOW_STYLES}</style>
            {children}
          </EditorContext.Provider>,
          shadowRoot
        )}
    </div>
  )
})

export default ShadowCanvas
