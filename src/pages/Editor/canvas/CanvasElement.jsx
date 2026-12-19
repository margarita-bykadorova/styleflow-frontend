import React from "react"
import { EditorContext } from "../EditorContext"
import { SUPPORTED_ELEMENT_TAGS } from "../editorConstants";

export default function CanvasElement({ element, showHighlight }) {
  const { page, selected, handleSelect } = React.useContext(EditorContext)

  const tag = (element.tag || "").toLowerCase().trim();
  const Tag = SUPPORTED_ELEMENT_TAGS.includes(tag) ? tag : "div";
  const isSelected = showHighlight && selected?.type === "element" && selected?.id === element.id;

  const handleClick = (e) => {
    e.stopPropagation();
    if (Tag === "a") e.preventDefault();
    handleSelect({ type: "element", id: element.id });
  };

  const sharedElementProps = {
    className: `canvas-element ${isSelected ? "is-selected" : ""}`,
    style: page?.data?.classStyles?.[element.className]?.styles ?? {},
    onClick: handleClick,
  };

  const attrs = element.attrs || {};

  if (Tag === "img") {
    return (
      <img
        {...sharedElementProps}
        src={attrs.src || ""}
        alt={attrs.alt || ""}
        draggable={false}
      />
    );
  }

  if (Tag === "input") {
    return (
      <input
        key={`${element.id}-${attrs.type || "text"}`}
        {...sharedElementProps}
        type={attrs.type || "text"}
        placeholder={attrs.placeholder || ""}
        disabled
      />
    );
  }

  if (Tag === "textarea") {
    return (
      <textarea
        {...sharedElementProps}
        {...attrs}
        defaultValue={element.content || ""}
        disabled
      />
    );
  }

  // eslint-disable-next-line react-hooks/static-components -- Tag is a tag-name string, not a component
  return <Tag {...sharedElementProps} {...attrs}>{element.content}</Tag>;
}
