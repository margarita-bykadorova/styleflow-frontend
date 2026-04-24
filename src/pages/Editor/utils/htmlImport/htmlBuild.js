import * as parse5 from "parse5";
import { nanoid } from "nanoid";
import { SELF_CLOSING_TAGS, TW_PREFIXES } from "../../editorConstants";
import { isSectionTag, isElementTag } from "../nodeHelpers";

// ---------- Attribute helpers ----------

function getAttrMap(node) {
  const attrs = {};

  (node.attrs ?? []).forEach(({ name, value }) => {
    attrs[name] = value;
  });

  return attrs;
}

function getNodeAttrs(node) {
  const attrs = getAttrMap(node);
  delete attrs.class;

  return attrs;
}

function getTextContent(node) {
  if (!node.childNodes) return "";

  return node.childNodes
    .filter((child) => child.nodeName === "#text")
    .map((child) => child.value)
    .join("")
    .trim();
}

// ---------- Class name helpers ----------

function extractNumber(className, prefix) {
  if (!className?.startsWith(prefix)) return null;

  const num = Number(className.replace(prefix, ""));
  return Number.isNaN(num) ? null : num;
}

function cleanImportedClassName(className = "") {
  const classes = className.trim().split(/\s+/).filter(Boolean);

  const cleaned = classes.filter((classItem) => {
    return !TW_PREFIXES.some(
      (prefix) => classItem === prefix || classItem.startsWith(prefix)
    );
  });

  return cleaned.join(" ");
}

function collectClassInfo(nodes = []) {
  const takenClassNames = new Set();
  let maxSection = 0;
  let maxElement = 0;

  function collect(list) {
    list.forEach((node) => {
      if (node.className) {
        takenClassNames.add(node.className);

        const sectionNumber = extractNumber(node.className, "section-");
        const elementNumber = extractNumber(node.className, "element-");

        if (sectionNumber && sectionNumber > maxSection) {
          maxSection = sectionNumber;
        }

        if (elementNumber && elementNumber > maxElement) {
          maxElement = elementNumber;
        }
      }

      if (node.children) {
        collect(node.children);
      }
    });
  }

  collect(nodes);

  return { takenClassNames, maxSection, maxElement };
}

function createClassManager(existingChildren = [], mode = "replace") {
  const { takenClassNames, maxSection, maxElement } =
    mode === "add"
      ? collectClassInfo(existingChildren)
      : { takenClassNames: new Set(), maxSection: 0, maxElement: 0 };

  let sectionCount = maxSection;
  let elementCount = maxElement;

  function getNextClassName(type) {
    if (type === "section") {
      sectionCount += 1;
      return `section-${sectionCount}`;
    }

    elementCount += 1;
    return `element-${elementCount}`;
  }

  function getClassName(node, type) {
    const attrs = getAttrMap(node);
    const importedClassName = cleanImportedClassName(attrs.class || "");

    if (importedClassName) {
      if (mode === "replace" || !takenClassNames.has(importedClassName)) {
        takenClassNames.add(importedClassName);

        const sectionNumber = extractNumber(importedClassName, "section-");
        const elementNumber = extractNumber(importedClassName, "element-");

        if (sectionNumber && sectionNumber > sectionCount) {
          sectionCount = sectionNumber;
        }

        if (elementNumber && elementNumber > elementCount) {
          elementCount = elementNumber;
        }

        return importedClassName;
      }
    }

    const newClassName = getNextClassName(type);
    takenClassNames.add(newClassName);
    return newClassName;
  }

  return { getClassName };
}

// ---------- Editor node builders ----------

function buildEditorChildren(nodes = [], getClassName) {
  return nodes
    .map((node) => buildEditorNode(node, getClassName))
    .filter(Boolean);
}

function buildEditorNode(node, getClassName) {
  const tag = node.tagName;
  if (!tag) return null;

  if (isSectionTag(tag)) {
    return {
      id: nanoid(),
      type: "section",
      tag,
      className: getClassName(node, "section"),
      styles: {},
      children: buildEditorChildren(node.childNodes ?? [], getClassName),
    };
  }

  if (isElementTag(tag)) {
    return {
      id: nanoid(),
      type: "element",
      tag,
      className: getClassName(node, "element"),
      styles: {},
      attrs: getNodeAttrs(node),
      content: SELF_CLOSING_TAGS.includes(tag) ? "" : getTextContent(node),
    };
  }

  return null;
}

// ---------- Main ----------

export function buildEditorData(html, options = {}) {
  const { mode = "replace", existingChildren = [] } = options;

  const fragment = parse5.parseFragment(html);
  const { getClassName } = createClassManager(existingChildren, mode);

  return {
    version: 2,
    styles: {},
    children: buildEditorChildren(fragment.childNodes ?? [], getClassName),
  };
}
