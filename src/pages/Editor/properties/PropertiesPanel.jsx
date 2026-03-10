import React from "react"
import { EditorContext } from "../EditorContext"
import { PropertiesUIProvider } from "./PropertiesUIContext"
import PropertiesSection from "./PropertiesSection"
import PropertiesElement from "./PropertiesElement"
import PropertiesPage from "./PropertiesPage"

export default function PropertiesPanel() {
  const { selected } = React.useContext(EditorContext)

  return (
    <PropertiesUIProvider>
      <section className="properties">
        <div className="panel-title-row">
          <h3 className="panel-title">Properties and styles</h3>
        </div>
        <div className="panel-body">
          {!selected && <p>Select an element to edit properties</p>}
          {selected?.type === "page" && <PropertiesPage />}
          {selected?.type === "section" && <PropertiesSection />}
          {selected?.type === "element" && <PropertiesElement />}
        </div>
      </section>
    </PropertiesUIProvider>
  )
}
