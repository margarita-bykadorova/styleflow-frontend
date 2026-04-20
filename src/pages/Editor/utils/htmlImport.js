import * as parse5 from "parse5";
import {
  SUPPORTED_SECTION_TAGS,
  SUPPORTED_ELEMENT_TAGS,
  INLINE_IGNORE_TAGS,
  PARENT_ONLY
} from "../editorConstants";
import { isAllowedChild, isAllowedParent } from "./nodeHelpers";

function collectTagNodes(node, nodes) {
  if (node.tagName) {
    const line = node.sourceCodeLocation?.startLine;

    nodes.push({
      tag: node.tagName,
      line,
    });
  }

  if (node.childNodes) {
    node.childNodes.forEach(child => collectTagNodes(child, nodes));
  }
}

function categorizeTags(nodes) {
  const supported = [];
  const unsupported = [];
  const ignored = [];

  nodes.forEach(({ tag, line }) => {
    const lineInfo = line ? ` (line ${line})` : "";

    if (INLINE_IGNORE_TAGS.includes(tag)) {
      ignored.push(`${tag}${lineInfo}`);
    } else if (
      SUPPORTED_SECTION_TAGS.includes(tag) ||
      SUPPORTED_ELEMENT_TAGS.includes(tag)
    ) {
      supported.push(`${tag}${lineInfo}`);
    } else {
      unsupported.push(`${tag}${lineInfo}`);
    }
  });

  return { supported, unsupported, ignored };
}

function checkStructure(node, parentTag, warnings) {
  const tag = node.tagName;
  const line = node.sourceCodeLocation?.startLine;
  const lineInfo = line ? ` (line ${line})` : "";

  if (tag) {
    if (!isAllowedChild(parentTag, tag)) {
      warnings.push(`${parentTag} cannot contain ${tag}${lineInfo}`);
    }

    if (!isAllowedParent(tag, parentTag)) {
      warnings.push(`${tag} must be inside ${PARENT_ONLY[tag].join(" or ")}${lineInfo}`);
    }
  }

  if (node.childNodes) {
    node.childNodes.forEach(child => checkStructure(child, tag ?? parentTag, warnings));
  }
}

export function scanHtml(html) {
  const fragment = parse5.parseFragment(html, { sourceCodeLocationInfo: true });

  const nodes = [];
  collectTagNodes(fragment, nodes);

  const categorized = categorizeTags(nodes);

  const structureWarnings = [];
  checkStructure(fragment, null, structureWarnings);

  return {
    ...categorized,
    structureWarnings,
  };
}
