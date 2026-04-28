import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesSection() {
  const { page, nodes, selected, handleUpdateNode, findNodeById } = React.useContext(EditorContext)
  const section = findNodeById(nodes, selected?.id)
  if (!section) return null

  function handlePatch(patch) {
    handleUpdateNode(section.id, patch)
  }

  return (
    <div className="properties-card">
      <h4>Section</h4>

      <PropGroup nodeId={section.id} groupName="general" title="General" defaultOpen={true}>
        <Controls.ClassNameControl
          className={section.className}
          onPatch={handlePatch}
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="typography" title="Typography">
        <Controls.FontFamilyControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.FontSizeControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.FontWeightControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.TextAlignControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.TextColorControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="layout" title="Layout">
        <Controls.LayoutControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.GapControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        {page?.data?.styles?.display === "flex" && (
          <Controls.FlexControl
            tw={section.tw}
            styles={section.styles}
            onPatch={handlePatch}
          />
        )}
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="sizing" title="Sizing">
        <Controls.WidthControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.HeightControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="spacing" title="Spacing">
        <Controls.SpacingControl
          type="padding"
          key={`${selected?.id}-padding`}
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.SpacingControl
          type="margin"
          key={`${selected?.id}-margin`}
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="box" title="Box styling">
        <Controls.BackgroundControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.OpacityControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderStyleControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderWidthControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderColorControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderRadiusControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />

        <Controls.BoxShadowControl
          tw={section.tw}
          styles={section.styles}
          onPatch={handlePatch}
        />
      </PropGroup>
    </div>
  )
}
