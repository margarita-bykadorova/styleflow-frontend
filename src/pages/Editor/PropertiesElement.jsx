import React from "react"
import { EditorContext } from "./EditorContext"

export default function PropertiesElement() {
  const { selected, sections, handleUpdateElement } = React.useContext(EditorContext)
  const section = sections.find(section => section.id === selected?.sectionId)
  const element = section?.elements.find(el => el.id === selected?.id)
  if (!element) return null

  return (

    <div className="properties-card">
      <h4>Element</h4>

      <div className="field">
        <label>Class name</label>
        <input
          type="text"
          value={element.className}
          onChange={(e) =>
            handleUpdateElement(section.id, element.id, {
              className: e.target.value
            })
          }
        />
      </div>

      <div className="field field--stack">
        <label>Content</label>
        <textarea
          name="content"
          placeholder="Type here..."
          rows={1}
          value={element.content ?? ""}

          onFocus={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
          }}

          onChange={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";

            handleUpdateElement(section.id, element.id, {
              content: e.target.value
            });
          }}

          onBlur={(e) => {
            e.target.style.height = "auto"
          }}
        />
      </div>

      <div className="field">
        <label>Background</label>
        <input
          type="color"
          name="backgroundColor"
          value={element.styles?.backgroundColor ?? "#ffffff"}
          onChange={(e) =>
            handleUpdateElement(section.id, element.id, {
              styles: {
                ...element.styles,
                backgroundColor: e.target.value
              }
            })
          }
        />
      </div>

    </div>
  )
}
