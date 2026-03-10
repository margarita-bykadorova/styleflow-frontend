import React from "react"
import { PropertiesUIContext } from "./PropertiesUIContext"

export default function PropGroup({
  nodeId,
  groupName,
  title,
  defaultOpen = false,
  children,
}) {
  const { toggleGroup, isGroupOpen } = React.useContext(PropertiesUIContext)
  const open = isGroupOpen(nodeId, groupName, defaultOpen)

  return (
    <div className="prop-group">
      <h5 onClick={() => toggleGroup(nodeId, groupName, defaultOpen)}>
        <span className={`prop-chevron ${open ? "open" : ""}`}>▶</span>
        {title}
      </h5>

      {open && children}
    </div>
  )
}
