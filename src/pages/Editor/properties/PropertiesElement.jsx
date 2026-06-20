import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesElement() {
  const {
    page,
    nodes,
    selected,
    handleUpdateNode,
    handleUpdateClassStyle,
    findNodeById,
    findParentNode
  } = React.useContext(EditorContext)

  const element = findNodeById(nodes, selected?.id)
  const parent = findParentNode(nodes, selected?.id)
  if (!element) return null

  const classStyle = page?.data?.classStyles?.[element.className] ?? { styles: {}, tw: {} }
  const parentClassStyle = page?.data?.classStyles?.[parent?.className] ?? { styles: {}, tw: {} }
  const attrs = element.attrs || {}
  const attrEntries = Object.entries(attrs)
  const tag = (element.tag || "").toLowerCase()
  const hasContent = !["img", "input"].includes(tag)

  function handleNodePatch(patch) {
    handleUpdateNode(element.id, patch)
  }

  function handleStylePatch(patch) {
    handleUpdateClassStyle(element.className, patch)
  }

  const styleControlProps = {
    tw: classStyle.tw,
    styles: classStyle.styles,
    onPatch: handleStylePatch,
  }

  return (
    <div className="properties-card">

      <PropGroup nodeId={element.id} groupName="general" title="General" defaultOpen={true}>

        <Controls.ClassNameControl
          className={element.className}
          onPatch={handleNodePatch}
        />

        {tag === "img" &&
          <Controls.ImageUploadControl
            attrs={attrs}
            onPatch={handleNodePatch}
          />
        }

        {attrEntries.map(([key, value]) => (
          <div className="field" key={key}>
            <label>{key}</label>
            <input
              type="text"
              value={value ?? ""}
              onChange={(e) => {
                handleNodePatch({
                  attrs: { ...attrs, [key]: e.target.value }
                })
              }}
            />
          </div>
        ))}

        {hasContent &&
          <Controls.ContentControl
            content={element.content}
            onPatch={handleNodePatch}
          />
        }
      </PropGroup>

      {tag !== "img" &&
        <PropGroup nodeId={element.id} groupName="typography" title="Typography">
          <Controls.FontFamilyControl {...styleControlProps} />
          <Controls.FontSizeControl {...styleControlProps} />
          <Controls.FontWeightControl {...styleControlProps} />
          <Controls.TextAlignControl {...styleControlProps} />
          <Controls.TextColorControl {...styleControlProps} />
        </PropGroup>
      }

      {(parentClassStyle.styles?.display === "flex") && (
        <PropGroup nodeId={element.id} groupName="layout" title="Layout">
          <Controls.FlexControl {...styleControlProps} />
        </PropGroup>
      )}

      <PropGroup nodeId={element.id} groupName="sizing" title="Sizing">
        <Controls.WidthControl {...styleControlProps} />
        <Controls.HeightControl {...styleControlProps} />

        {tag === "img" &&
          <>
            <Controls.AspectRatioControl {...styleControlProps} />
            <Controls.ObjectFitControl {...styleControlProps} />
            <Controls.ObjectPositionControl {...styleControlProps} />
          </>
        }
      </PropGroup>

      <PropGroup nodeId={element.id} groupName="spacing" title="Spacing">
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

      <PropGroup nodeId={element.id} groupName="box" title="Box styling">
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
