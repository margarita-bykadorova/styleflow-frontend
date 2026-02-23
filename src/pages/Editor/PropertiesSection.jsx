import React from "react"
import { EditorContext } from "./EditorContext"
import * as Controls from "./controls"

export default function PropertiesSection() {
  const { selected, sections, handleUpdateSection } = React.useContext(EditorContext)
  const section = sections.find(section => section.id === selected?.id)
  if (!section) return null

  return (
    <div className="properties-card">
      <h4>Section</h4>

      <Controls.ClassNameControl
        className={section.className}
        onPatch={(patch) => handleUpdateSection(section.id, patch)}
      />

      <Controls.BackgroundControl
        custom={section.custom}
        styles={section.styles}
        onPatch={(patch) =>
          handleUpdateSection(section.id, patch)
        }
      />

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
        custom={section.custom}
        styles={section.styles}
        onPatch={(patch) =>
          handleUpdateSection(section.id, patch)
        }
      />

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

      <Controls.GapControl
        tw={section.tw}
        styles={section.styles}
        onPatch={(patch) =>
          handleUpdateSection(section.id, patch)
        }
      />

    </div>
  )
}