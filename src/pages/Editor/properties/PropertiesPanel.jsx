import React from "react"
import { EditorContext } from "../EditorContext"
import { PropertiesUIProvider } from "./PropertiesUIContext"
import PropertiesSection from "./PropertiesSection"
import PropertiesElement from "./PropertiesElement"
import PropertiesPage from "./PropertiesPage"

const CHIP_LABEL = {
  idle: "No changes",
  pending: "Unsaved changes",
  saving: "Saving…",
  saved: "Saved ✓",
  error: "Failed to save",
}

export default function PropertiesPanel({ saveStatus, onRetrySave, onExport }) {
  const { selected } = React.useContext(EditorContext)

  return (
    <PropertiesUIProvider>
      <section className="properties">
        <div className="panel-title-row">
          <h3 className="panel-title">Properties</h3>
          <p className="panel-subtitle">
            {!selected && "and styles"}
            {selected?.type === "page" && "page styles"}
            {selected?.type === "section" && "section styles"}
            {selected?.type === "element" && "element styles"}
          </p>
        </div>
        <div className="panel-body">
          {!selected && <p>Select an element to edit properties</p>}
          {selected?.type === "page" && <PropertiesPage />}
          {selected?.type === "section" && <PropertiesSection />}
          {selected?.type === "element" && <PropertiesElement />}
        </div>
        <div className="properties-footer">
          <button
            className={`properties-footer-btn autosave-chip autosave-chip--${saveStatus}`}
            disabled={saveStatus !== "error"}
            onClick={saveStatus === "error" ? onRetrySave : undefined}
          >
            {CHIP_LABEL[saveStatus] ?? "No changes"}
          </button>
          <button className="btn-primary properties-footer-btn" onClick={onExport}>
            Export code
          </button>
        </div>
      </section>
    </PropertiesUIProvider>
  )
}
