import React from "react"
import { EditorContext } from "./EditorContext"

export default function PropertiesSection() {
  const { selected, sections, handleUpdateSection } = React.useContext(EditorContext)
  const section = sections.find(section => section.id === selected?.id)
  if (!section) return null

  return (
    <div className="properties-card">
      <h4>Section</h4>

      <div className="field">
        <label>Class name</label>
        <input
          type="text"
          name="className"
          value={section.className}
          onChange={(e) =>
            handleUpdateSection(section.id, { className: e.target.value })
          }
        />
      </div>

      <div className="field">
        <label>Background</label>
        <input
          type="color"
          name="backgroundColor"
          value={section.styles?.backgroundColor ?? "#ffffff"}
          onChange={(e) =>
            handleUpdateSection(section.id, {
              styles: {
                ...section.styles,
                backgroundColor: e.target.value
              }
            })
          }
        />
      </div>

    </div>
  )
}