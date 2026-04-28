import * as parse5 from "parse5";
import {
  SUPPORTED_SECTION_TAGS,
  SUPPORTED_ELEMENT_TAGS,
  INLINE_IGNORE_TAGS,
  PARENT_ONLY,
} from "../../editorConstants";
import { isAllowedChild, isAllowedParent } from "../nodeHelpers";

// ---------- Helpers ----------

function collectTagNodes(node, nodes) {
  if (node.tagName) {
    nodes.push({
      tag: node.tagName,
      line: node.sourceCodeLocation?.startLine,
      sourceCodeLocation: node.sourceCodeLocation,
    });
  }

  if (node.childNodes) {
    node.childNodes.forEach(child => collectTagNodes(child, nodes));
  }
}

function createMarker(node, message, severity) {
  const location = node.sourceCodeLocation;

  return {
    startLineNumber: location?.startLine || 1,
    startColumn: location?.startCol || 1,
    endLineNumber: location?.endLine || location?.startLine || 1,
    endColumn: location?.endCol || location?.startCol || 1,
    message,
    severity,
  };
}

function categorizeTags(tagNodes) {
  const supported = [];
  const unsupported = [];
  const ignored = [];
  const markers = [];

  tagNodes.forEach((tagNode) => {
    const { tag, line } = tagNode;
    const lineInfo = line ? ` (line ${line})` : "";

    if (INLINE_IGNORE_TAGS.includes(tag)) {
      ignored.push(`<${tag}>${lineInfo}`);
      markers.push(
        createMarker(tagNode, `<${tag}> will be flattened to text`, "warning")
      );
    } else if (
      SUPPORTED_SECTION_TAGS.includes(tag) ||
      SUPPORTED_ELEMENT_TAGS.includes(tag)
    ) {
      supported.push(`<${tag}>${lineInfo}`);
    } else {
      unsupported.push(`<${tag}>${lineInfo}`);
      markers.push(
        createMarker(tagNode, `<${tag}> is not supported and will be removed`, "error")
      );
    }
  });

  return { supported, unsupported, ignored, markers };
}

function checkStructure(node, parentTag, warnings, markers) {
  const tag = node.tagName;
  const line = node.sourceCodeLocation?.startLine;
  const lineInfo = line ? ` (line ${line})` : "";

  if (tag) {
    const tagNode = { tag, sourceCodeLocation: node.sourceCodeLocation };

    if (!isAllowedChild(parentTag, tag)) {
      warnings.push(
        `<${parentTag}> cannot contain <${tag}>${lineInfo}`
      );
      markers.push(
        createMarker(
          tagNode,
          `<${parentTag}> cannot contain <${tag}> (<${tag}> will be removed)`,
          "error"
        )
      );
    }

    if (!isAllowedParent(tag, parentTag)) {
      warnings.push(
        `<${tag}> must be inside ${PARENT_ONLY[tag]
          .map(t => `<${t}>`)
          .join(" or ")}${lineInfo}`
      );
      markers.push(
        createMarker(
          tagNode,
          `<${tag}> must be inside ${PARENT_ONLY[tag]
            .map(t => `<${t}>`)
            .join(" or ")} (<${tag}> will be removed)`,
          "error"
        )
      );
    }
  }

  if (node.childNodes) {
    node.childNodes.forEach((child) =>
      checkStructure(child, tag ?? parentTag, warnings, markers)
    );
  }
}

// ---------- Main ----------

export function scanHtml(html) {
  const fragment = parse5.parseFragment(html, { sourceCodeLocationInfo: true });

  const tagNodes = [];
  collectTagNodes(fragment, tagNodes);

  const categorized = categorizeTags(tagNodes);

  const structureWarnings = [];
  checkStructure(fragment, null, structureWarnings, categorized.markers);

  return {
    supported: categorized.supported,
    unsupported: categorized.unsupported,
    ignored: categorized.ignored,
    structureWarnings,
    markers: categorized.markers,
  };
}
