import React from "react"
import { EditorContext } from "../EditorContext"
import { PropertiesUIProvider } from "./PropertiesUIContext"
import PropertiesSection from "./PropertiesSection"
import PropertiesElement from "./PropertiesElement"
import PropertiesPage from "./PropertiesPage"

export default function PropertiesPanel({ onSave, onExport, saveStatus }) {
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
          <button className="properties-footer-btn" onClick={onSave} disabled={saveStatus === "saving"}>
            {saveStatus === "idle" && "Save page"}
            {saveStatus === "saving" && "Saving…"}
            {saveStatus === "saved" && "Saved ✓"}
            {saveStatus === "error" && "Failed"}
          </button>
          <button className="btn-primary properties-footer-btn" onClick={onExport}>
            Export code
          </button>
        </div>
      </section>
    </PropertiesUIProvider>
  )
}
