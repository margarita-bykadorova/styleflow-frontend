import { findNodeById } from "./nodeOperations"

export function flattenNodes(nodes = [], parentId = null, result = []) {
  nodes.forEach((node, index) => {
    result.push({ id: node.id, parentId, index, node })

    if (node.type === "section") {
      flattenNodes(node.children ?? [], node.id, result)
    }
  })

  return result
}

export function insertNodeAt(nodes = [], parentId, index, nodeToInsert) {
  if (parentId === null) {
    const updated = [...nodes]
    updated.splice(index, 0, nodeToInsert)
    return updated
  }

  return nodes.map(node => {
    if (node.type === "section" && node.id === parentId) {
      const children = [...(node.children ?? [])]
      children.splice(index, 0, nodeToInsert)

      return { ...node, children }
    }

    if (node.type === "section") {
      return {
        ...node,
        children: insertNodeAt(node.children ?? [], parentId, index, nodeToInsert),
      }
    }

    return node
  })
}

export function getDropTarget(rootNodes, overId, dropPosition) {
  const target = findNodeById(rootNodes, overId)
  if (!target) return null

  if (target.type === "section" && (target.children ?? []).length === 0) {
    return {
      parentId: target.id,
      index: 0,
    }
  }

  const rows = flattenNodes(rootNodes)
  const targetRow = rows.find(row => row.id === overId)

  if (!targetRow) return null

  return {
    parentId: targetRow.parentId,
    index: dropPosition === "after"
      ? targetRow.index + 1
      : targetRow.index,
  }
}

export function isDescendant(node, targetId) {
  return (node.children ?? []).some((child) => {
    if (child.id === targetId) return true;
    if (child.type !== "section") return false;

    return isDescendant(child, targetId);
  });
}
