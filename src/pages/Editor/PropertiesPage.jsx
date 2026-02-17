import React from "react"
import { EditorContext } from "./EditorContext"

export default function PropertiesPage() {
  const { page, handleUpdatePage } = React.useContext(EditorContext)

  if (!page) return null

  return (
    <>
      <h4>Page</h4>

      <div className="field">
        <label>Background</label>
        <input
          type="color"
          value={page.data.styles?.backgroundColor ?? "#ffffff"}
          onChange={(e) =>
            handleUpdatePage({
              styles: {
                ...page.data.styles,
                backgroundColor: e.target.value
              }
            })
          }
        />
      </div>
    </>
  )
}