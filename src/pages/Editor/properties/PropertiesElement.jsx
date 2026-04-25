import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesElement() {
  const { nodes, selected, handleUpdateNode, findNodeById, findParentNode } = React.useContext(EditorContext)

  const element = findNodeById(nodes, selected?.id)
  const parent = findParentNode(nodes, selected?.id)
  if (!element) return null

  const attrs = element.attrs || {}
  const attrEntries = Object.entries(attrs)
  const tag = (element.tag || "").toLowerCase()
  const hasContent = !["img", "input"].includes(tag)

  function handlePatch(patch) {
    handleUpdateNode(element.id, patch)
  }

  return (
    <div className="properties-card">
      <h4>Element</h4>

      <PropGroup nodeId={element.id} groupName="general" title="General" defaultOpen={true}>

        <Controls.ClassNameControl
          className={element.className}
          onPatch={handlePatch}
        />

        {tag === "img" &&
          <Controls.ImageUploadControl
            attrs={attrs}
            onPatch={handlePatch}
          />
        }

        {attrEntries.map(([key, value]) => (
          <div className="field" key={key}>
            <label>{key}</label>
            <input
              type="text"
              value={value ?? ""}
              onChange={(e) => {
                handleUpdateNode(element.id, {
                  attrs: { ...attrs, [key]: e.target.value }
                })
              }}
            />
          </div>
        ))}

        {hasContent &&
          <Controls.ContentControl
            content={element.content}
            onPatch={handlePatch}
          />
        }
      </PropGroup>

      {tag !== "img" &&
        <PropGroup nodeId={element.id} groupName="typography" title="Typography">

          <Controls.FontFamilyControl
            tw={element.tw}
            styles={element.styles}
            onPatch={handlePatch}
          />

          <Controls.FontSizeControl
            tw={element.tw}
            styles={element.styles}
            onPatch={handlePatch}
          />

          <Controls.FontWeightControl
            tw={element.tw}
            styles={element.styles}
            onPatch={handlePatch}
          />

          <Controls.TextAlignControl
            tw={element.tw}
            styles={element.styles}
            onPatch={handlePatch}
          />

          <Controls.TextColorControl
            tw={element.tw}
            styles={element.styles}
            onPatch={handlePatch}
          />
        </PropGroup>
      }

      {(parent?.styles?.display === "flex") && (
        <PropGroup nodeId={element.id} groupName="layout" title="Layout">
          <Controls.FlexControl
            tw={element.tw}
            styles={element.styles}
            onPatch={handlePatch}
          />
        </PropGroup>
      )}

      <PropGroup nodeId={element.id} groupName="sizing" title="Sizing">

        <Controls.WidthControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.HeightControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        {tag === "img" &&
          <>
            <Controls.AspectRatioControl
              tw={element.tw}
              styles={element.styles}
              onPatch={handlePatch}
            />

            <Controls.ObjectFitControl
              tw={element.tw}
              styles={element.styles}
              onPatch={handlePatch}
            />

            <Controls.ObjectPositionControl
              tw={element.tw}
              styles={element.styles}
              onPatch={handlePatch}
            />
          </>
        }
      </PropGroup>


      <PropGroup nodeId={element.id} groupName="spacing" title="Spacing">

        <Controls.SpacingControl
          type="padding"
          key={`${selected?.id}-padding`}
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.SpacingControl
          type="margin"
          key={`${selected?.id}-margin`}
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />
      </PropGroup>

      <PropGroup nodeId={element.id} groupName="box" title="Box styling">

        <Controls.BackgroundControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.OpacityControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderStyleControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderWidthControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderColorControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.BorderRadiusControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />

        <Controls.BoxShadowControl
          tw={element.tw}
          styles={element.styles}
          onPatch={handlePatch}
        />
      </PropGroup>

    </div>
  )
}
