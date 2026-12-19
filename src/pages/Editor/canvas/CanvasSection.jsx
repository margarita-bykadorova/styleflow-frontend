import React from "react"
import { EditorContext } from "../EditorContext"
import CanvasElement from "./CanvasElement"
import { SUPPORTED_SECTION_TAGS } from "../editorConstants"

export default function CanvasSection({ section, showHighlight }) {
  const { page, selected, handleSelect } = React.useContext(EditorContext)

  const tag = (section.tag || "").toLowerCase().trim()
  const Tag = SUPPORTED_SECTION_TAGS.includes(tag) ? tag : "div"
  const classStyle = page?.data?.classStyles?.[section.className] ?? { styles: {}, tw: {} }

  const childEl = (section.children ?? []).map(node =>
    node.type === "section" ? (
      <CanvasSection
        key={node.id}
        section={node}
        showHighlight={showHighlight}
      />
    ) : (
      <CanvasElement
        key={node.id}
        element={node}
        showHighlight={showHighlight}
      />
    )
  )

  const isSelected = selected?.type === "section" && selected?.id === section.id;

  function onSelect(event) {
    event.stopPropagation()
    handleSelect({ type: "section", id: section.id })
  }

  return (
    // eslint-disable-next-line react-hooks/static-components -- Tag is a tag-name string, not a component
    <Tag
      className={`canvas-section ${isSelected ? "is-selected" : ""}`}
      style={classStyle.styles}
      onClick={onSelect}
    >
      {childEl}
    </Tag>
  );
}
