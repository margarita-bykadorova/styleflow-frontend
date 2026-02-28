import React from "react"
import { EditorContext } from "./EditorContext"
import * as Controls from "./controls"

export default function PropertiesPage() {
  const { page, handleUpdatePage } = React.useContext(EditorContext)

  if (!page) return null

  return (
    <div className="properties-card">
      <h4>Page</h4>

      <div className="prop-group">
        <h5>Typography</h5>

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
      </div>

      <div className="prop-group">
        <h5>Spacing</h5>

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
      </div>

      <div className="prop-group">
        <h5>Box styling</h5>

        <Controls.BackgroundControl
          custom={page.data.custom}
          styles={page.data.styles}
          onPatch={(patch) =>
            handleUpdatePage(patch)
          }
        />
      </div>

      <div className="prop-group">
        <h5>Layout</h5>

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
      </div>

    </div>
  )
}