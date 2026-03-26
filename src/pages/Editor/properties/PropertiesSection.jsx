import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesSection() {
  const { page, selected, sections, handleUpdateSection } = React.useContext(EditorContext)
  const section = sections.find(section => section.id === selected?.id)
  if (!section) return null

  return (
    <div className="properties-card">
      <h4>Section</h4>

      <PropGroup nodeId={section.id} groupName="general" title="General" defaultOpen={true}>
        <Controls.ClassNameControl
          className={section.className}
          onPatch={(patch) => handleUpdateSection(section.id, patch)}
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="typography" title="Typography">
        <Controls.FontFamilyControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.FontSizeControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.FontWeightControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.TextAlignControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.TextColorControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="layout" title="Layout">
        <Controls.LayoutControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.GapControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        {page?.data?.styles?.display === "flex" && (
          <Controls.FlexControl
            tw={section.tw}
            styles={section.styles}
            onPatch={(patch) =>
              handleUpdateSection(section.id, patch)
            }
          />
        )}
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="sizing" title="Sizing">
        <Controls.WidthControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.HeightControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="spacing" title="Spacing">
        <Controls.SpacingControl
          type="padding"
          key={`${selected?.id}-padding`}
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.SpacingControl
          type="margin"
          key={`${selected?.id}-margin`}
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />
      </PropGroup>

      <PropGroup nodeId={section.id} groupName="box" title="Box styling">
        <Controls.BackgroundControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.OpacityControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.BorderStyleControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.BorderWidthControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.BorderColorControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.BorderRadiusControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />

        <Controls.BoxShadowControl
          tw={section.tw}
          styles={section.styles}
          onPatch={(patch) =>
            handleUpdateSection(section.id, patch)
          }
        />
      </PropGroup>
    </div>
  )
}
