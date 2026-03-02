import React from "react"
import { EditorContext } from "./EditorContext"

const ALLOWED_TAGS = ["h1", "h2", "h3", "p", "div", "span", "button", "input", "a", "img"];

export default function CanvasElement({ element, sectionId, showHighlight }) {
  const { selected, handleSelect } = React.useContext(EditorContext)
  const type = (element.type || "").toLowerCase().trim();
  const Tag = ALLOWED_TAGS.includes(type) ? type : "div";
  const isSelected = showHighlight && selected?.type === "element" && selected?.id === element.id;

  const handleClick = (e) => {
    e.stopPropagation();
    if (Tag === "a") e.preventDefault();
    handleSelect({ type: "element", id: element.id, sectionId });
  };

  const sharedElementProps = {
    className: `canvas-element ${isSelected ? "is-selected" : ""}`,
    style: element.styles ?? {},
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

  return <Tag {...sharedElementProps} {...attrs}>{element.content}</Tag>;
}