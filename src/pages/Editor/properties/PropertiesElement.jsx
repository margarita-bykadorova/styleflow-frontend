import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesElement() {
  const { selected, sections, handleUpdateElement } = React.useContext(EditorContext)
  const section = sections.find(section => section.id === selected?.sectionId)
  const element = section?.elements.find(el => el.id === selected?.id)
  const attrs = element.attrs || {}
  const attrEntries = Object.entries(attrs)
  const hasContent = !["img", "input"].includes((element.type || "").toLowerCase())
  if (!element) return null

  return (

    <div className="properties-card">
      <h4>Element</h4>

      <PropGroup nodeId={element.id} groupName="general" title="General" defaultOpen={true}>

        <Controls.ClassNameControl
          className={element.className}
          onPatch={(patch) => handleUpdateElement(section.id, element.id, patch)}
        />

        {element.type === "img" &&
          <Controls.ImageUploadControl
            attrs={attrs}
            onPatch={(patch) => handleUpdateElement(section.id, element.id, patch)}
          />
        }

        {attrEntries.map(([key, value]) => (
          <div className="field" key={key}>
            <label>{key}</label>
            <input
              type="text"
              value={value ?? ""}
              onChange={(e) => {
                handleUpdateElement(section.id, element.id, {
                  attrs: { ...attrs, [key]: e.target.value }
                })
              }}
            />
          </div>
        ))}

        {hasContent &&
          <Controls.ContentControl
            content={element.content}
            onPatch={(patch) => handleUpdateElement(section.id, element.id, patch)}
          />
        }
      </PropGroup>

      {element.type !== "img" &&
        <PropGroup nodeId={element.id} groupName="typography" title="Typography">

          <Controls.FontFamilyControl
            tw={element.tw}
            styles={element.styles}
            onPatch={(patch) =>
              handleUpdateElement(section.id, element.id, patch)
            }
          />

          <Controls.FontSizeControl
            tw={element.tw}
            styles={element.styles}
            onPatch={(patch) =>
              handleUpdateElement(section.id, element.id, patch)
            }
          />

          <Controls.FontWeightControl
            tw={element.tw}
            styles={element.styles}
            onPatch={(patch) =>
              handleUpdateElement(section.id, element.id, patch)
            }
          />

          <Controls.TextAlignControl
            tw={element.tw}
            styles={element.styles}
            onPatch={(patch) =>
              handleUpdateElement(section.id, element.id, patch)
            }
          />

          <Controls.TextColorControl
            tw={element.tw}
            styles={element.styles}
            onPatch={(patch) =>
              handleUpdateElement(section.id, element.id, patch)
            }
          />
        </PropGroup>
      }

      {(section?.styles?.display === "flex") && (
        <PropGroup nodeId={element.id} groupName="layout" title="Layout">
          <Controls.FlexControl
            tw={element.tw}
            styles={element.styles}
            onPatch={(patch) =>
              handleUpdateElement(section.id, element.id, patch)
            }
          />
        </PropGroup>
      )}

      <PropGroup nodeId={element.id} groupName="sizing" title="Sizing">

        <Controls.WidthControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.HeightControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        {element.type === "img" &&
          <>
            <Controls.AspectRatioControl
              tw={element.tw}
              styles={element.styles}
              onPatch={(patch) =>
                handleUpdateElement(section.id, element.id, patch)
              }
            />

            <Controls.ObjectFitControl
              tw={element.tw}
              styles={element.styles}
              onPatch={(patch) =>
                handleUpdateElement(section.id, element.id, patch)
              }
            />

            <Controls.ObjectPositionControl
              tw={element.tw}
              styles={element.styles}
              onPatch={(patch) =>
                handleUpdateElement(section.id, element.id, patch)
              }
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
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.SpacingControl
          type="margin"
          key={`${selected?.id}-margin`}
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />
      </PropGroup>

      <PropGroup nodeId={element.id} groupName="box" title="Box styling">

        <Controls.BackgroundControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.OpacityControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.BorderStyleControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.BorderWidthControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.BorderColorControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.BorderRadiusControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />

        <Controls.BoxShadowControl
          tw={element.tw}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />
      </PropGroup>

    </div>
  )
}
