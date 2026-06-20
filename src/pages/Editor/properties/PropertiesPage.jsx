import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesPage() {
  const { page, handleUpdatePage } = React.useContext(EditorContext)
  if (!page) return null

  const styleControlProps = {
    tw: page.data.tw,
    styles: page.data.styles,
    onPatch: handleUpdatePage,
  }

  return (
    <div className="properties-card">

      <PropGroup nodeId={page.id} groupName="typography" title="Typography">
        <Controls.FontFamilyControl {...styleControlProps} />
        <Controls.FontSizeControl {...styleControlProps} />
        <Controls.FontWeightControl {...styleControlProps} />
        <Controls.TextAlignControl {...styleControlProps} />
        <Controls.TextColorControl {...styleControlProps} />
      </PropGroup>

      <PropGroup nodeId={page.id} groupName="layout" title="Layout">
        <Controls.LayoutControl {...styleControlProps} />
        <Controls.GapControl {...styleControlProps} />
      </PropGroup>

      <PropGroup nodeId={page.id} groupName="spacing" title="Spacing">
        <Controls.SpacingControl
          type="padding"
          key={`page-padding`}
          {...styleControlProps}
        />

        <Controls.SpacingControl
          type="margin"
          key={`page-margin`}
          {...styleControlProps}
        />
      </PropGroup>

      <PropGroup nodeId={page.id} groupName="box" title="Box styling">
        <Controls.BackgroundControl {...styleControlProps} />
      </PropGroup>

    </div>
  )
}
