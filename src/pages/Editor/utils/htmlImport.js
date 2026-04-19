import * as parse5 from "parse5";

export function scanHtml(html) {
  const fragment = parse5.parseFragment(html);

  const tags = new Set();

  function collectTags(node) {
    if (node.tagName) {
      tags.add(node.tagName);
    }

    if (node.childNodes) {
      node.childNodes.forEach(collectTags);
    }
  }

  collectTags(fragment);

  return {
    tags: Array.from(tags),
  };
}
