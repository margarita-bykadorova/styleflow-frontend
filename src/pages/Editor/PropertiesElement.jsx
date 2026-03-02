import React from "react"
import { EditorContext } from "./EditorContext"
import * as Controls from "./controls"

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

      <div className="prop-group">
        <h5>General</h5>

        <Controls.ClassNameControl
          className={element.className}
          onPatch={(patch) => handleUpdateElement(section.id, element.id, patch)}
        />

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
      </div>

      <div className="prop-group">
        <h5>Typography</h5>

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
          custom={element.custom}
          styles={element.styles}
          onPatch={(patch) =>
            handleUpdateElement(section.id, element.id, patch)
          }
        />
      </div>

      <div className="prop-group">
        <h5>Spacing</h5>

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
      </div>

      <div className="prop-group">
        <h5>Box styling</h5>

        <Controls.BackgroundControl
          custom={element.custom}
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
          custom={element.custom}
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
      </div>

    </div>
  )
}
