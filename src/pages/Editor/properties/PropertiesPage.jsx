import React from "react"
import { EditorContext } from "../EditorContext"
import * as Controls from "../controls"
import PropGroup from "./PropGroup"

export default function PropertiesPage() {
  const { page, handleUpdatePage } = React.useContext(EditorContext)
  if (!page) return null

  return (
    <div className="properties-card">
      <h4>Page</h4>

      <PropGroup nodeId={page.id} groupName="typography" title="Typography">

        <Controls.FontFamilyControl
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />

        <Controls.FontSizeControl
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />

        <Controls.FontWeightControl
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />

        <Controls.TextAlignControl
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />

        <Controls.TextColorControl
          custom={page.data.custom}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />
      </PropGroup>

      <PropGroup nodeId={page.id} groupName="spacing" title="Spacing">

        <Controls.SpacingControl
          type="padding"
          key={`page-padding`}
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />

        <Controls.SpacingControl
          type="margin"
          key={`page-margin`}
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />
      </PropGroup>

      <PropGroup nodeId={page.id} groupName="box" title="Box styling">

        <Controls.BackgroundControl
          custom={page.data.custom}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />
      </PropGroup>

      <PropGroup nodeId={page.id} groupName="layout" title="Layout">
        <Controls.LayoutControl
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />

        <Controls.GapControl
          tw={page.data.tw}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />
      </PropGroup>
    </div>
  )
}
