import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesSection() {
  const {
    page,
    nodes,
    selected,
    handleUpdateNode,
    handleUpdateClassStyle,
    findNodeById
  } = React.useContext(EditorContext)

  const section = findNodeById(nodes, selected?.id)
  if (!section) return null

  const classStyle = page?.data?.classStyles?.[section.className] ?? { styles: {}, tw: {} }

  function handleNodePatch(patch) {
    handleUpdateNode(section.id, patch)
  }

  function handleStylePatch(patch) {
    handleUpdateClassStyle(section.className, patch)
  }

  const styleControlProps = {
    tw: classStyle.tw,
    styles: classStyle.styles,
    onPatch: handleStylePatch,
  }

  return (
    <div className="properties-card">

      <PropGroup nodeId={section.id} groupName="general" title="General" defaultOpen={true}>
        <Controls.ClassNameControl
          className={section.className}
          onPatch={handleNodePatch}
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="typography" title="Typography">
        <Controls.FontFamilyControl {...styleControlProps} />
        <Controls.FontSizeControl {...styleControlProps} />
        <Controls.FontWeightControl {...styleControlProps} />
        <Controls.TextAlignControl {...styleControlProps} />
        <Controls.TextColorControl {...styleControlProps} />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="layout" title="Layout">
        <Controls.LayoutControl {...styleControlProps} />
        <Controls.GapControl {...styleControlProps} />

        {page?.data?.styles?.display === "flex" && (
          <Controls.FlexControl {...styleControlProps} />
        )}
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="sizing" title="Sizing">
        <Controls.WidthControl {...styleControlProps} />
        <Controls.HeightControl {...styleControlProps} />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="spacing" title="Spacing">
        <Controls.SpacingControl
          type="padding"
          key={`${selected?.id}-padding`}
          {...styleControlProps}
        />

        <Controls.SpacingControl
          type="margin"
          key={`${selected?.id}-margin`}
          {...styleControlProps}
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="box" title="Box styling">
        <Controls.BackgroundControl {...styleControlProps} />
        <Controls.OpacityControl {...styleControlProps} />
        <Controls.BorderStyleControl {...styleControlProps} />
        <Controls.BorderWidthControl {...styleControlProps} />
        <Controls.BorderColorControl {...styleControlProps} />
        <Controls.BorderRadiusControl {...styleControlProps} />
        <Controls.BoxShadowControl {...styleControlProps} />
      </PropGroup>
    </div>
  )
}
