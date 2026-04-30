import { nanoid } from "nanoid"

export function updatePageChildren(prev, children) {
  return {
    ...prev,
    data: {
      ...prev.data,
      children,
    },
  }
}

export function findNodeById(nodes = [], nodeId) {
  for (const node of nodes) {
    if (node.id === nodeId) return node

    if (node.type === "section") {
      const found = findNodeById(node.children ?? [], nodeId)
      if (found) return found
    }
  }

  return null
}

export function findParentNode(nodes = [], nodeId, parent = null) {
  for (const node of nodes) {
    if (node.id === nodeId) return parent

    if (node.type === "section") {
      const found = findParentNode(node.children ?? [], nodeId, node)
      if (found) return found
    }
  }

  return null
}

export function getNextClassName(nodes = [], prefix) {
  let max = 0

  function collect(list) {
    list.forEach((node) => {
      const name = node.className || ""

      if (name.startsWith(prefix)) {
        const num = Number(name.replace(prefix, ""))
        if (!isNaN(num) && num > max) {
          max = num
        }
      }

      if (node.children) {
        collect(node.children)
      }
    })
  }

  collect(nodes)

  return `${prefix}${max + 1}`
}

export function getDefaultAttrs(tag) {
  if (tag === "a") return { href: "" }
  if (tag === "img") return { src: "", alt: "" }
  if (tag === "input") return { type: "text", placeholder: "" }
  return {}
}

export function createNode(nodes = [], nodeType, tag) {
  if (nodeType === "section") {
    return {
      id: nanoid(),
      type: "section",
      tag,
      className: getNextClassName(nodes, "section-"),
      styles: {},
      children: [],
    }
  }

  return {
    id: nanoid(),
    type: "element",
    tag,
    className: getNextClassName(nodes, "element-"),
    content: "",
    styles: {},
    attrs: getDefaultAttrs(tag),
  }
}

export function addChild(nodes = [], parentId, childNode) {
  return nodes.map((node) => {
    if (node.type === "section" && node.id === parentId) {
      return {
        ...node,
        children: [...(node.children ?? []), childNode],
      }
    }

    if (node.type === "section") {
      return {
        ...node,
        children: addChild(node.children ?? [], parentId, childNode),
      }
    }

    return node
  })
}

export function removeNode(nodes = [], nodeId) {
  return nodes
    .filter((node) => node.id !== nodeId)
    .map((node) => {
      if (node.type !== "section") return node

      return {
        ...node,
        children: removeNode(node.children ?? [], nodeId),
      }
    })
}

export function updateNode(nodes = [], nodeId, patch) {
  return nodes.map((node) => {
    if (node.id === nodeId) return { ...node, ...patch }

    if (node.type === "section") {
      return {
        ...node,
        children: updateNode(node.children ?? [], nodeId, patch),
      }
    }

    return node
  })
}
