import * as parse5 from "parse5";
import { INLINE_IGNORE_TAGS } from "../../editorConstants";
import { isSupportedTag } from "../nodeHelpers";

// ---------- Cleaning helpers ----------

function cleanChildren(nodes = [], parentTag) {
  return nodes
    .map(node => cleanNode(node, parentTag))
    .flat()
    .filter(Boolean);
}

function cleanNode(node, parentTag = null) {
  if (node.nodeName === "#text") {
    return { ...node };
  }

  if (!node.tagName) {
    if (!node.childNodes) return null;

    return {
      ...node,
      childNodes: cleanChildren(node.childNodes, parentTag),
    };
  }

  const tag = node.tagName;

  // --- Rule 1: invalid li / option → remove entirely
  if (tag === "li" && !["ul", "ol"].includes(parentTag)) {
    return null;
  }

  if (tag === "option" && parentTag !== "select") {
    return null;
  }

  // --- Rule 2: inline or unsupported → unwrap
  if (INLINE_IGNORE_TAGS.includes(tag) || !isSupportedTag(tag)) {
    return cleanChildren(node.childNodes, parentTag);
  }

  // --- Rule 3: restricted containers → filter children strictly
  if (tag === "ul" || tag === "ol") {
    const cleanedChildren = (node.childNodes ?? [])
      .map(child => cleanNode(child, tag))
      .filter(child => child && child.tagName === "li");

    return { ...node, childNodes: cleanedChildren };
  }

  if (tag === "select") {
    const cleanedChildren = (node.childNodes ?? [])
      .map(child => cleanNode(child, tag))
      .filter(child => child && child.tagName === "option");

    return { ...node, childNodes: cleanedChildren };
  }

  // --- default: keep tag, clean children normally
  return {
    ...node,
    childNodes: cleanChildren(node.childNodes, tag),
  };
}

// ---------- Main ----------

export function cleanHtml(html) {
  const fragment = parse5.parseFragment(html);

  const cleanedChildren = cleanChildren(fragment.childNodes, null);

  const cleanedFragment = {
    ...fragment,
    childNodes: cleanedChildren,
  };

  return parse5.serialize(cleanedFragment);
}
