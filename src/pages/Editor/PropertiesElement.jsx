import React from "react"
import { EditorContext } from "./EditorContext"
import * as Controls from "./controls"

export default function PropertiesElement() {
  const { selected, sections, handleUpdateElement } = React.useContext(EditorContext)
  const section = sections.find(section => section.id === selected?.sectionId)
  const element = section?.elements.find(el => el.id === selected?.id)
  if (!element) return null

  return (

    <div className="properties-card">
      <h4>Element</h4>

      <Controls.ClassNameControl
        className={element.className}
        onPatch={(patch) => handleUpdateElement(section.id, element.id, patch)}
      />

      <Controls.ContentControl
        content={element.content}
        onPatch={(patch) => handleUpdateElement(section.id, element.id, patch)}
      />

      <Controls.BackgroundControl
        custom={element.custom}
        styles={element.styles}
        onPatch={(patch) =>
          handleUpdateElement(section.id, element.id, patch)
        }
      />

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
  )
}
