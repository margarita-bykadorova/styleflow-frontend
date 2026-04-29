import React from "react"
import { AuthContext } from "../../context/AuthContext"
import { getPage, updatePage } from "../../api"
import { nanoid } from "nanoid"

const EditorContext = React.createContext()
export { EditorContext }

export default function EditorContextProvider({ children, pageId }) {
  const { authRequest } = React.useContext(AuthContext)
  const [page, setPage] = React.useState(null);
  const [selected, setSelected] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const nodes = page?.data?.children ?? [];

  // --- Load page ---

  async function loadPage(pageId) {
    if (!pageId) return;

    setLoading(true);
    setError(null);

    const result = await authRequest((token) => getPage(pageId, token));

    if (result.error) {
      setPage(null);
      setError(result.error.status === 404 ? "not_found" : "failed");
      setLoading(false);
      return;
    }

    const data = result.data;
    data.data = data.data ?? {};
    data.data.styles = data.data.styles ?? {};
    data.data.children = data.data.children ?? [];

    setPage(data);
    setLoading(false);
  }

  React.useEffect(() => {
    setPage(null);
    setSelected(null);
    setError(null)
    setLoading(true);
    loadPage(pageId);
  }, [pageId, authRequest]);

  // --- Helpers ---

  function updateChildren(prev, children) {
    return {
      ...prev,
      data: {
        ...prev.data,
        children,
      },
    }
  }

  function findNodeById(nodes = [], nodeId) {
    for (const node of nodes) {
      if (node.id === nodeId) return node;

      if (node.type === "section") {
        const found = findNodeById(node.children ?? [], nodeId);
        if (found) return found;
      }
    }

    return null;
  }

  function findParentNode(nodes = [], nodeId, parent = null) {
    for (const node of nodes) {
      if (node.id === nodeId) return parent;

      if (node.type === "section") {
        const found = findParentNode(node.children ?? [], nodeId, node);
        if (found) return found;
      }
    }

    return null;
  }

  function getNextClassName(nodes = [], prefix) {
    let max = 0;

    function collect(list) {
      list.forEach((node) => {
        const name = node.className || "";

        if (name.startsWith(prefix)) {
          const num = Number(name.replace(prefix, ""));
          if (!isNaN(num) && num > max) {
            max = num;
          }
        }

        if (node.children) {
          collect(node.children);
        }
      });
    }

    collect(nodes);

    return `${prefix}${max + 1}`;
  }

  function getDefaultAttrs(tag) {
    if (tag === "a") return { href: "" };
    if (tag === "img") return { src: "", alt: "" };
    if (tag === "input") return { type: "text", placeholder: "" };
    return {};
  }

  function createNode(nodeType, tag) {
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

  function addChild(nodes = [], parentId, childNode) {
    return nodes.map((node) => {
      if (node.type === "section" && node.id === parentId) {
        return {
          ...node,
          children: [...(node.children ?? []), childNode],
        };
      }

      if (node.type === "section") {
        return {
          ...node,
          children: addChild(node.children ?? [], parentId, childNode),
        };
      }

      return node;
    });
  }

  function removeNode(nodes = [], nodeId) {
    return nodes
      .filter(node => node.id !== nodeId)
      .map(node => {
        if (node.type !== "section") return node

        return {
          ...node,
          children: removeNode(node.children ?? [], nodeId),
        }
      })
  }

  function updateNode(nodes = [], nodeId, patch) {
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

  function flattenNodes(nodes = [], parentId = null, result = []) {
    nodes.forEach((node, index) => {
      result.push({ id: node.id, parentId, index, node })

      if (node.type === "section") {
        flattenNodes(node.children ?? [], node.id, result)
      }
    })

    return result
  }

  function insertNodeAt(nodes = [], parentId, index, nodeToInsert) {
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

  function getDropTarget(rootNodes, overId, dropPosition) {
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

  function isDescendant(node, targetId) {
    return (node.children ?? []).some((child) => {
      if (child.id === targetId) return true;
      if (child.type !== "section") return false;

      return isDescendant(child, targetId);
    });
  }

  // --- Node actions ---

  function handleSelect(selection) {
    setSelected(selection)
  }

  function handleAddNode(parentId = null, nodeType, tag) {
    const newNode = createNode(nodeType, tag)

    setPage((prev) => {
      const currentChildren = prev.data.children ?? []
      const nextChildren = parentId
        ? addChild(currentChildren, parentId, newNode)
        : [...currentChildren, newNode]

      return updateChildren(prev, nextChildren)
    })

    setSelected({ type: nodeType, id: newNode.id })
  }

  function handleDeleteNode(nodeId) {
    const confirmed = window.confirm(
      selected?.type === "section"
        ? "Delete this section and all its content?"
        : "Delete this element?"
    )
    if (!confirmed) return

    setPage((prev) => {
      const nextChildren = removeNode(prev.data.children ?? [], nodeId)

      return updateChildren(prev, nextChildren)
    })

    setSelected(null)
  }

  function handleUpdateNode(nodeId, patch) {
    setPage((prev) => {
      const nextChildren = updateNode(prev.data.children ?? [], nodeId, patch)

      return updateChildren(prev, nextChildren)
    })
  }

  function handleReorderNode(activeId, overId, dropPosition = "before") {
    if (!activeId || !overId || activeId === overId) return

    setPage((prev) => {
      const rootNodes = prev.data.children ?? []

      const dragged = findNodeById(rootNodes, activeId)
      const target = findNodeById(rootNodes, overId)
      const dropTarget = getDropTarget(rootNodes, overId, dropPosition)

      if (!dragged || !target || !dropTarget) return prev
      if (dragged.type === "section" && isDescendant(dragged, target.id)) return prev

      const withoutDragged = removeNode(rootNodes, activeId)
      const nextChildren = insertNodeAt(
        withoutDragged,
        dropTarget.parentId,
        dropTarget.index,
        dragged
      )

      return updateChildren(prev, nextChildren)
    })
  }

  // --- Page actions ---

  function handleUpdatePage(patch) {
    setPage(prev => ({
      ...prev,
      data: {
        ...(prev.data ?? {}),
        ...patch
      }
    }))
  }

  async function handleSavePage() {
    if (!page?.id) return false

    const result = await authRequest((token) => updatePage(page.id, page, token));
    return !result.error
  }

  return (
    <EditorContext.Provider value={{
      page,
      setPage,
      loading,
      error,
      nodes,
      selected,
      findNodeById,
      findParentNode,
      handleSelect,
      handleAddNode,
      handleDeleteNode,
      handleUpdatePage,
      handleUpdateNode,
      handleReorderNode,
      handleSavePage,
    }}
    >
      {children}
    </EditorContext.Provider>
  )
}
