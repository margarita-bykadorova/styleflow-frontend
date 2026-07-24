import React from "react"
import { EditorContext } from "../EditorContext"
import { PropertiesUIProvider } from "./PropertiesUIContext"
import PropertiesSection from "./PropertiesSection"
import PropertiesElement from "./PropertiesElement"
import PropertiesPage from "./PropertiesPage"
import { CHIP_LABEL } from "../editorConstants"

export default function PropertiesPanel({ autosaveStatus, onRetryAutosave, onExport }) {
  const { isAiSession, selected } = React.useContext(EditorContext)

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
            className={`properties-footer-btn autosave-chip autosave-chip--${autosaveStatus}`}
            disabled={autosaveStatus !== "error"}
            onClick={autosaveStatus === "error" ? onRetryAutosave : undefined}
          >
            {CHIP_LABEL[autosaveStatus] ?? "No changes to save"}
          </button>
          <button
            className={`properties-footer-btn ${isAiSession ? "btn-ghost" : "btn-primary"}`}
            disabled={isAiSession}
            title={isAiSession ? "Unavailable during an AI session" : undefined}
            onClick={onExport}
          >
            Export code
          </button>
        </div>
      </section>
    </PropertiesUIProvider>
  )
}
